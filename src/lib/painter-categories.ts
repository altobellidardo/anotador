export const PAINTER_CATEGORIES: readonly string[] = [
  'Animales',
  'Comidas',
  'Bebidas',
  'Postres',
  'Frutas y verduras',
  'Deportes',
  'Instrumentos musicales',
  'Profesiones',
  'Transportes',
  'Herramientas',
  'Objetos de la casa',
  'Electrodomésticos',
  'Ropa y accesorios',
  'Partes del cuerpo',
  'Lugares y edificios',
  'Naturaleza',
  'Clima',
  'Espacio exterior',
  'Fondo del mar',
  'Insectos',
  'Aves',
  'Dinosaurios',
  'Películas',
  'Series',
  'Videojuegos',
  'Superhéroes',
  'Personajes de dibujos',
  'Cuentos y fantasía',
  'Países y banderas',
  'Fiestas y celebraciones',
  'Escuela y oficina',
  'Playa y vacaciones',
  'Cocina',
  'Juegos y juguetes',
  'Tecnología',
  'Emociones y gestos',
  'Acciones y verbos',
  'Monstruos y criaturas'
]

export interface CategoryDrawResult {
  category: string
  /** Updated list of used categories for the current cycle. */
  used: string[]
}

/**
 * Picks a random category without repeating until the whole pool has been used.
 * Keeps `random` injectable so tests are deterministic and future AI providers
 * can slot in beside this pure helper.
 */
export function pickNextCategory(
  used: readonly string[],
  pool: readonly string[] = PAINTER_CATEGORIES,
  random: () => number = Math.random
): CategoryDrawResult {
  const usedSet = new Set(used)
  const remaining = pool.filter((item) => !usedSet.has(item))
  const candidates = remaining.length > 0 ? remaining : pool
  const index = Math.min(candidates.length - 1, Math.floor(random() * candidates.length))
  const category = candidates[index]

  return {
    category,
    used: remaining.length > 0 ? [...used, category] : [category]
  }
}
