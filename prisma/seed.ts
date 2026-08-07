import { prisma } from "../lib/prisma";

async function main() {
  console.log("🌱 Iniciando el seeding de la base de datos...");

  // Categorías
  const categoriasData = [
    { name: "Papelería" },
    { name: "Aulas" },
    { name: "Laboratorio" },
    { name: "Aseo" },
  ];

  const categorias: Record<string, string> = {};

  for (const cat of categoriasData) {
    const created = await prisma.category.create({
      data: cat,
    });
    categorias[created.name] = created.id;
    console.log(`✅ Categoría creada: ${created.name}`);
  }

  // Productos
  const productosData = [
    {
      name: "Resmas de papel tamaño carta",
      description: "Paquete de 500 hojas blancas",
      price: 5.5,
      quantity: 150,
      categoryId: categorias["Papelería"],
    },
    {
      name: "Marcadores de pizarra (Caja)",
      description: "Caja de 12 marcadores de colores surtidos",
      price: 12.0,
      quantity: 45,
      categoryId: categorias["Papelería"],
    },
    {
      name: "Proyector EPSON 1080p",
      description: "Proyector para salones de clase",
      price: 450.0,
      quantity: 8,
      categoryId: categorias["Aulas"],
    },
    {
      name: "Borradores de pizarra",
      description: "Borrador magnético",
      price: 2.5,
      quantity: 30,
      categoryId: categorias["Aulas"],
    },
    {
      name: "Microscopio Binocular",
      description: "Microscopio óptico avanzado para estudiantes",
      price: 320.0,
      quantity: 12,
      categoryId: categorias["Laboratorio"],
    },
    {
      name: "Tubos de ensayo (Pack 50)",
      description: "Tubos de vidrio borosilicato",
      price: 25.0,
      quantity: 20,
      categoryId: categorias["Laboratorio"],
    },
    {
      name: "Galón de Cloro",
      description: "Cloro industrial 4 Litros",
      price: 8.5,
      quantity: 40,
      categoryId: categorias["Aseo"],
    },
    {
      name: "Escobas",
      description: "Escoba de cerdas duras",
      price: 4.0,
      quantity: 25,
      categoryId: categorias["Aseo"],
    },
  ];

  for (const prod of productosData) {
    const created = await prisma.product.create({
      data: prod,
    });
    console.log(`✅ Producto creado: ${created.name}`);
  }

  console.log("🎉 Seeding completado exitosamente.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
