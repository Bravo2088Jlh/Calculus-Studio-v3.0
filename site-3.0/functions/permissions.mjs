import { AppError, rows } from './http.mjs';

export const ROLES = ['open', 'student', 'teacher', 'admin', 'platform_owner'];

export async function loadPrincipal(db, userId) {
  const users = rows(await db.from('users')
    .select('id,username,display_name,status,created_at,must_change_password').eq('id', userId).limit(1));
  if (users.length !== 1 || users[0].status !== 'active') throw new AppError('login_required', 401);
  const roleRows = rows(await db.from('user_roles').select('role').eq('user_id', userId).limit(10));
  const roles = [...new Set(roleRows.map((row) => row.role).filter((role) => ROLES.includes(role)))];
  if (!roles.includes('open')) roles.unshift('open');
  const user = users[0];
  return {
    id: user.id,
    username: user.username,
    display_name: user.display_name,
    status: user.status,
    created_at: user.created_at,
    mustChangePassword: user.must_change_password === true,
    roles,
  };
}

export function hasRole(principal, role) {
  return principal.roles.includes(role);
}

export function isPlatformOwner(principal) {
  return hasRole(principal, 'platform_owner');
}

export function isAdmin(principal) {
  return isPlatformOwner(principal) || hasRole(principal, 'admin');
}

export function requireRole(principal, role) {
  if (!hasRole(principal, role)) throw new AppError('forbidden', 403);
}

export function requireAdmin(principal) {
  if (!isAdmin(principal)) throw new AppError('admin_required', 403);
}

export function requireOwner(principal) {
  if (!isPlatformOwner(principal)) throw new AppError('owner_required', 403);
}

export async function getClassAccess(db, principal, classId) {
  const classes = rows(await db.from('classes').select('*').eq('id', classId).limit(1));
  if (classes.length !== 1 || classes[0].archived) throw new AppError('not_found', 404);
  const classroom = classes[0];
  if (isAdmin(principal) || classroom.owner_teacher_id === principal.id) {
    return { classroom, role: 'teacher' };
  }
  const members = rows(await db.from('class_members').select('role')
    .eq('class_id', classId).eq('user_id', principal.id).limit(1));
  if (members.length !== 1) throw new AppError('not_found', 404);
  return { classroom, role: members[0].role };
}

export async function requireClassMember(db, principal, classId) {
  return getClassAccess(db, principal, classId);
}

export async function requireClassTeacher(db, principal, classId) {
  const access = await getClassAccess(db, principal, classId);
  if (access.role !== 'teacher' && !isAdmin(principal)) throw new AppError('forbidden', 403);
  return access;
}

export async function audit(db, principal, action, targetType, targetId, payload = {}) {
  await db.from('audit_logs').insert({
    id: crypto.randomUUID(),
    actor_id: principal.id,
    action,
    target_type: targetType,
    target_id: String(targetId),
    payload,
    created_at: new Date().toISOString(),
  });
}