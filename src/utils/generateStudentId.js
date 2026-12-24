// Student ID = department code + start year of the session + 3-digit roll.
// Example: department "CSE", session "2024-2025" -> CSE24001, then CSE24002 ...
// NOTE: when the backend exists, generate this on the SERVER (inside a transaction),
// otherwise two admins creating a student at the same time can get the same ID.
export default function generateStudentId(department, academicSession, students) {
    if (!department || !academicSession) {
        return '';
    }

    const prefix = `${department}${academicSession.slice(2, 4)}`;

    const existingRolls = students
        .filter((student) => student.studentId?.startsWith(prefix))
        .map((student) => Number(student.studentId.slice(prefix.length)));

    const nextRoll = Math.max(0, ...existingRolls) + 1;

    return `${prefix}${String(nextRoll).padStart(3, '0')}`;
}