// Student ID = department code + start year of the session + 3-digit roll.
// Example: department "CSE", session "2024-2025" -> CSE24001, then CSE24002 ...
// `existingIds` comes from the database, e.g. ['CSE26001', 'EEE26001'].
// NOTE: when students are saved, generate this on the SERVER (inside a transaction),
// otherwise two admins creating a student at the same time can get the same ID.
export default function generateStudentId(department, academicSession, existingIds) {
    if (!department || !academicSession) {
        return '';
    }

    const prefix = `${department}${academicSession.slice(2, 4)}`;

    const existingRolls = existingIds
        .filter((id) => id.startsWith(prefix))
        .map((id) => Number(id.slice(prefix.length)));

    const nextRoll = Math.max(0, ...existingRolls) + 1;

    return `${prefix}${String(nextRoll).padStart(3, '0')}`;
}