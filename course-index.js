const LOCAL_COURSE_PATH = /^content\/courses\/[\w.-]+\.json$/;

export function buildCourseRouteMap(modules) {
  if (!Array.isArray(modules)) throw new TypeError('le manifeste des cours doit contenir une liste de modules');
  const routes = {};
  for (const [index, item] of modules.entries()) {
    if (!item || typeof item.id !== 'string' || !item.id || !LOCAL_COURSE_PATH.test(item.path || '') || !Array.isArray(item.chapterIds) || item.chapterIds.length < 1 || item.chapterIds.some((id) => typeof id !== 'string' || !id) || new Set(item.chapterIds).size !== item.chapterIds.length || !item.chapterIds.includes(item.id)) {
      throw new TypeError(`entrée ${index + 1} invalide dans le manifeste des cours`);
    }
    for (const chapterId of item.chapterIds) {
      if (Object.hasOwn(routes, chapterId)) throw new TypeError(`le chapitre ${chapterId} est déclaré dans plusieurs modules`);
      routes[chapterId] = item.path;
    }
  }
  return routes;
}
