import subjects from '../data/subjects.json';

// Every subject folder is picked up automatically: adding a subject means adding data files only.
const chapterFiles = import.meta.glob('../data/*/ch*.json', { eager: true, import: 'default' });
const glossaryFiles = import.meta.glob('../data/*/glossary.json', { eager: true, import: 'default' });

const bySubject = (files, id) =>
  Object.entries(files).filter(([path]) => path.split('/')[2] === id).flatMap(([, rows]) => rows);

export { subjects };
export const getSubject = (id) => subjects.find((s) => s.id === id);
export const getQuestions = (id) => bySubject(chapterFiles, id);
export const getGlossary = (id) => bySubject(glossaryFiles, id);

// An exam (ZH) narrows a subject to its chapters; pages take this scope in place of the subject.
export const getScope = (subject, examId) => {
  const exam = subject.exams?.find((e) => e.id === examId && e.active);
  if (!exam) return null;
  // `renumber`: this exam counts its chapters in its own order (`no`), while `n` stays the data files' number.
  const chapters = subject.chapters.filter((c) => exam.chapters.includes(c.n))
    .map((c, i) => (exam.renumber ? { ...c, no: i + 1 } : c));
  return { ...subject, exam, chapters, path: `${subject.id}/${exam.id}`, title: `${subject.name}, ${exam.name}` };
};
const inScope = (scope, chapter) => scope.chapters.some((c) => c.n === chapter);
// Section numbers follow the exam's chapter numbers, so they match its note.
const renumber = (scope, row, chapter) => {
  const no = scope.chapters.find((c) => c.n === chapter).no;
  return no ? { ...row, section: row.section.replace(/^\d+/, no) } : row;
};
export const scopeQuestions = (scope) => getQuestions(scope.id).filter((q) => inScope(scope, q.chapter))
  .map((q) => renumber(scope, q, q.chapter));
export const scopeGlossary = (scope) => getGlossary(scope.id).filter((g) => inScope(scope, +g.section.split('.')[0]))
  .map((g) => renumber(scope, g, +g.section.split('.')[0]));
