import { getDatabase } from './index';

export async function listProjects({ search, page = 1, pageSize = 50 }: { search?: string; page?: number; pageSize?: number }) {
  const database = getDatabase();
  const where = search ? { OR: [{ name: { contains: search, mode: 'insensitive' as const } }, { organization: { name: { contains: search, mode: 'insensitive' as const } } }] } : {};
  const [items, total] = await Promise.all([database.project.findMany({ where, include: { organization: true, milestones: { orderBy: { dueAt: 'asc' } }, services: { include: { service: true } }, industries: { include: { industry: true } } }, orderBy: { updatedAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }), database.project.count({ where })]);
  return { items: items.map((project) => ({ ...project, progress: project.milestones.length ? Math.round((project.milestones.filter((milestone) => milestone.status === 'COMPLETE').length / project.milestones.length) * 100) : project.progress })), total, page, pageSize };
}

export async function getProject(id: string) {
  const database = getDatabase();
  const project = await database.project.findUnique({ where: { id }, include: { organization: true, milestones: { orderBy: { dueAt: 'asc' } }, services: { include: { service: true } }, industries: { include: { industry: true } } } });
  if (!project) return null;
  const progress = project.milestones.length ? Math.round((project.milestones.filter((milestone) => milestone.status === 'COMPLETE').length / project.milestones.length) * 100) : project.progress;
  return { ...project, progress };
}

export async function updateProjectCatalogueRelationships({ projectId, serviceIds, industryIds, actorId }: { projectId: string; serviceIds: string[]; industryIds: string[]; actorId: string }) {
  const database = getDatabase();
  return database.$transaction(async (transaction) => {
    const project = await transaction.project.findUnique({ where: { id: projectId }, select: { id: true } });
    if (!project) throw new Error('Project not found.');
    const uniqueServiceIds = [...new Set(serviceIds)];
    const uniqueIndustryIds = [...new Set(industryIds)];
    await transaction.projectService.deleteMany({ where: { projectId } });
    await transaction.projectIndustry.deleteMany({ where: { projectId } });
    if (uniqueServiceIds.length) await transaction.projectService.createMany({ data: uniqueServiceIds.map((serviceId) => ({ projectId, serviceId })) });
    if (uniqueIndustryIds.length) await transaction.projectIndustry.createMany({ data: uniqueIndustryIds.map((industryId) => ({ projectId, industryId })) });
    await transaction.auditLog.create({ data: { actorId, action: 'PROJECT_CATALOGUE_RELATIONSHIPS_UPDATED', targetType: 'Project', targetId: projectId, outcome: 'SUCCESS', metadata: { serviceIds: uniqueServiceIds, industryIds: uniqueIndustryIds } } });
    return getProject(projectId);
  });
}

export async function updateMilestone({ id, status, actorId, reason }: { id: string; status: 'PLANNED' | 'IN_PROGRESS' | 'BLOCKED' | 'COMPLETE'; actorId: string; reason?: string }) {
  const database = getDatabase();
  return database.$transaction(async (transaction) => {
    const current = await transaction.projectMilestone.findUnique({ where: { id } });
    if (!current) throw new Error('Milestone not found.');
    const completedAt = status === 'COMPLETE' ? new Date() : null;
    const milestone = await transaction.projectMilestone.update({ where: { id }, data: { status, completedAt } });
    const milestones = await transaction.projectMilestone.findMany({ where: { projectId: current.projectId } });
    const progress = milestones.length ? Math.round((milestones.filter((item) => item.status === 'COMPLETE').length / milestones.length) * 100) : 0;
    await transaction.project.update({ where: { id: current.projectId }, data: { progress } });
    await transaction.auditLog.create({ data: { actorId, action: 'PROJECT_MILESTONE_UPDATED', targetType: 'ProjectMilestone', targetId: id, outcome: 'SUCCESS', reason, metadata: { from: current.status, to: status, projectId: current.projectId, progress } } });
    return { milestone, progress };
  });
}
