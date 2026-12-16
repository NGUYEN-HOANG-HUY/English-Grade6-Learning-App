// shortcut: copy of the 16 unit titles in app/learning.mjs; replace with GET /api/state when the API is wired.
export const units = [
  'My New School', 'My House', 'My Friends', 'Review 1',
  'My Neighbourhood', 'Natural Wonders of Viet Nam', 'Our Tet Holiday', 'Review 2',
  'Television', 'Sports and Games', 'Cities of the World', 'Review 3',
  'Our Houses in the Future', 'Our Greener World', 'Robots', 'Review 4',
].map((title, index) => ({ id: index + 1, term: index < 8 ? 1 : 2, title }))

export const findUnit = (param: string | undefined) => units.find((u) => String(u.id) === param)
