// Public boundary for the curriculum module in the v0.4 walking skeleton.
// Production implementation will replace this demo provider with Prisma repositories.

const demoCurriculumTerms = Object.freeze({
  academicYear: Object.freeze({ code: '2026-2027', label: 'Năm học mẫu lớp 6' }),
  textbook: Object.freeze({ code: 'GS6', title: 'Global Success 6', grade: 6 }),
  terms: Object.freeze([
    Object.freeze({ code: 'SEMESTER_1', name: 'Học kỳ I', orderNo: 1, volume: Object.freeze({ code: 'T1', title: 'Tập 1', orderNo: 1 }), isDefault: true }),
    Object.freeze({ code: 'SEMESTER_2', name: 'Học kỳ II', orderNo: 2, volume: Object.freeze({ code: 'T2', title: 'Tập 2', orderNo: 2 }), isDefault: true }),
  ]),
  source: 'demo_configuration',
});

export function getDemoCurriculumTerms() {
  return demoCurriculumTerms;
}
