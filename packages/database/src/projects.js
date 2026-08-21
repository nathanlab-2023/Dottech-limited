"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listProjects = listProjects;
exports.getProject = getProject;
exports.updateMilestone = updateMilestone;
const index_1 = require("./index");
async function listProjects({ search, page = 1, pageSize = 50 }) {
    const database = (0, index_1.getDatabase)();
    const where = search ? { OR: [{ name: { contains: search, mode: 'insensitive' } }, { organization: { name: { contains: search, mode: 'insensitive' } } }] } : {};
    const [items, total] = await Promise.all([database.project.findMany({ where, include: { organization: true, milestones: { orderBy: { dueAt: 'asc' } } }, orderBy: { updatedAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }), database.project.count({ where })]);
    return { items: items.map((project) => ({ ...project, progress: project.milestones.length ? Math.round((project.milestones.filter((milestone) => milestone.status === 'COMPLETE').length / project.milestones.length) * 100) : project.progress })), total, page, pageSize };
}
async function getProject(id) {
    const database = (0, index_1.getDatabase)();
    const project = await database.project.findUnique({ where: { id }, include: { organization: true, milestones: { orderBy: { dueAt: 'asc' } } } });
    if (!project)
        return null;
    const progress = project.milestones.length ? Math.round((project.milestones.filter((milestone) => milestone.status === 'COMPLETE').length / project.milestones.length) * 100) : project.progress;
    return { ...project, progress };
}
async function updateMilestone({ id, status, actorId, reason }) {
    const database = (0, index_1.getDatabase)();
    return database.$transaction(async (transaction) => {
        const current = await transaction.projectMilestone.findUnique({ where: { id } });
        if (!current)
            throw new Error('Milestone not found.');
        const completedAt = status === 'COMPLETE' ? new Date() : null;
        const milestone = await transaction.projectMilestone.update({ where: { id }, data: { status, completedAt } });
        const milestones = await transaction.projectMilestone.findMany({ where: { projectId: current.projectId } });
        const progress = milestones.length ? Math.round((milestones.filter((item) => item.status === 'COMPLETE').length / milestones.length) * 100) : 0;
        await transaction.project.update({ where: { id: current.projectId }, data: { progress } });
        await transaction.auditLog.create({ data: { actorId, action: 'PROJECT_MILESTONE_UPDATED', targetType: 'ProjectMilestone', targetId: id, outcome: 'SUCCESS', reason, metadata: { from: current.status, to: status, projectId: current.projectId, progress } } });
        return { milestone, progress };
    });
}
