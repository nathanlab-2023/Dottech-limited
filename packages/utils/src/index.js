"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leadTransitions = exports.contentTransitions = void 0;
exports.transitionContent = transitionContent;
exports.transitionLead = transitionLead;
exports.slugify = slugify;
const validators_1 = require("@dottech/validators");
exports.contentTransitions = [
    { from: 'DRAFT', to: 'IN_REVIEW' }, { from: 'IN_REVIEW', to: 'CHANGES_REQUESTED' }, { from: 'IN_REVIEW', to: 'APPROVED' },
    { from: 'APPROVED', to: 'SCHEDULED' }, { from: 'APPROVED', to: 'PUBLISHED' }, { from: 'SCHEDULED', to: 'PUBLISHED' },
    { from: 'PUBLISHED', to: 'UNPUBLISHED' }, { from: 'UNPUBLISHED', to: 'ARCHIVED' }, { from: 'PUBLISHED', to: 'ARCHIVED' },
    { from: 'CHANGES_REQUESTED', to: 'DRAFT' }, { from: 'UNPUBLISHED', to: 'DRAFT' },
];
exports.leadTransitions = [
    { from: 'NEW', to: 'ASSIGNED' }, { from: 'NEW', to: 'DUPLICATE' }, { from: 'ASSIGNED', to: 'BEING_QUALIFIED' },
    { from: 'BEING_QUALIFIED', to: 'NEEDS_INFORMATION' }, { from: 'BEING_QUALIFIED', to: 'NURTURE' }, { from: 'BEING_QUALIFIED', to: 'DUPLICATE' },
    { from: 'BEING_QUALIFIED', to: 'UNQUALIFIED' }, { from: 'BEING_QUALIFIED', to: 'QUALIFIED' }, { from: 'NEEDS_INFORMATION', to: 'BEING_QUALIFIED' },
];
function transitionContent(from, to) { (0, validators_1.assertTransition)(exports.contentTransitions, from, to); return to; }
function transitionLead(from, to) { (0, validators_1.assertTransition)(exports.leadTransitions, from, to); return to; }
function slugify(value) { return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
