import type { Role } from './catalog';
import type { Progress } from './progress';

export function review(role: Role, progress: Progress)
{
	const remaining = role.questions.filter(item => !progress[item.id]?.done);
	const first = role.questions.findIndex(item => item === remaining[0]);
	return { completed: role.questions.length - remaining.length, first };
}
