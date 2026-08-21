"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isContentStatus = isContentStatus;
exports.isLeadStatus = isLeadStatus;
exports.assertRequiredFields = assertRequiredFields;
exports.assertSlug = assertSlug;
exports.assertIntakePayload = assertIntakePayload;
exports.assertTransition = assertTransition;
const types_1 = require("@dottech/types");
function isContentStatus(value) { return types_1.contentStatuses.includes(value); }
function isLeadStatus(value) { return types_1.leadStatuses.includes(value); }
function assertRequiredFields(input, fields) {
    const missing = fields.filter((field) => typeof input[field] !== 'string' || !String(input[field]).trim());
    if (missing.length)
        throw new Error(`Missing required fields: ${missing.join(', ')}`);
}
function assertSlug(slug) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
        throw new Error('Slug must contain lowercase letters, numbers and hyphens only.');
}
function assertIntakePayload(input, kind) {
    const fields = kind === 'enquiry' ? ['name', 'email', 'serviceInterest', 'message'] : ['name', 'email', 'objective'];
    assertRequiredFields(input, fields);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(input.email)))
        throw new Error('A valid email address is required.');
}
function assertTransition(allowed, from, to) {
    if (from === to || !allowed.some((transition) => transition.from === from && transition.to === to))
        throw new Error(`Invalid workflow transition: ${from} -> ${to}`);
}
