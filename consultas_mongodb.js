/***************************************************
 * Almacenamiento y Consultas de Datos en Big Data
 * Base de datos: talabarteriaDB
 * Caso de uso: Talabartería Mi Viejo
 * Autor: Brayan Camilo Torres
 ***************************************************/

/* =================================================
   1. SELECCIONAR BASE DE DATOS
   ================================================= */
use talabarteriaDB;

/* =================================================
   2. INSERCIÓN DE DATOS DE PRUEBA
   ================================================= */

/* -----------------------------
   2.1 PROVEEDORES
   ----------------------------- */
db.proveedores.insertMany([
  {
    codigo: "PROV001",
    nombre: "Curtimbre Los Andes",
    tipo: "Cuero y pieles",
    telefono: "3101234567",
    correo: "contacto@losandes.com",
    ciudad: "Ibagué",
    direccion: "Cra 5 #12-34",
    estado: "Activo"
  },
  {
    codigo: "PROV002",
    nombre: "Talabartería Central",
    tipo: "Herrajes y accesorios",
    telefono: "3112345678",
    correo: "ventas@talabarteriacentral.com",
    ciudad: "Bogotá",
    direccion: "Cl 45 #18-20",
    estado: "Activo"
  },
  {
    codigo: "PROV003",
    nombre: "Herrajes Colombia",
    tipo: "Hebillas y remaches",
    telefono: "3009876543",
    correo: "info@herrajescolombia.co",
    ciudad: "Medellín",
    direccion: "Av 30 #55-10",
    estado: "Activo"
  },
  {
    codigo: "PROV004",
    nombre: "Suministros El Toro",
    tipo: "Hilos y cabuyas",
    telefono: "3155558899",
    correo: "suministros@eltoro.com",
    ciudad: "Pereira",
    direccion: "Cl 9 #7-22",
    estado: "Activo"
  },
  {
    codigo: "PROV005",
    nombre: "CueroFino SAS",
    tipo: "Cuero de exportación",
    telefono: "3024447788",
    correo: "comercial@cuerofino.com",
    ciudad: "Cali",
    direccion: "Cra 80 #25-60",
    estado: "Activo"
  }
]);

/* -----------------------------
   2.2 MATERIALES
   ----------------------------- */
db.materiales.insertMany([
  {
    codigo: "MAT001",
    nombre: "Cuero vaqueta café",
    categoria: "Cuero",
    unidadMedida: "Metro",
    precioCompra: 45000,
    proveedorCodigo: "PROV001",
    stockMinimo: 10,
    activo: true
  },
  {
    codigo: "MAT002",
    nombre: "Cuero vaqueta negro",
    categoria: "Cuero",
    unidadMedida: "Metro",
    precioCompra: 47000,
    proveedorCodigo: "PROV001",
    stockMinimo: 8,
    activo: true
  },
  {
    codigo: "MAT003",
    nombre: "Cuero sintético negro",
    categoria: "Sintético",
    unidadMedida: "Metro",
    precioCompra: 18000,
    proveedorCodigo: "PROV005",
    stockMinimo: 15,
    activo: true
  },
  {
    codigo: "MAT004",
    nombre: "Hilo encerado negro",
    categoria: "Hilo",
    unidadMedida: "Rollo",
    precioCompra: 9000,
    proveedorCodigo: "PROV004",
    stockMinimo: 20,
    activo: true
  },
  {
    codigo: "MAT005",
    nombre: "Hilo nylon blanco",
    categoria: "Hilo",
    unidadMedida: "Rollo",
    precioCompra: 8000,
    proveedorCodigo: "PROV004",
    stockMinimo: 20,
    activo: true
  },
  {
    codigo: "MAT006",
    nombre: "Cabuya natural",
    categoria: "Cabuya",
    unidadMedida: "Rollo",
    precioCompra: 7000,
    proveedorCodigo: "PROV004",
    stockMinimo: 10,
    activo: true
  },
  {
    codigo: "MAT007",
    nombre: "Hebilla metálica 1 pulgada",
    categoria: "Herraje",
    unidadMedida: "Unidad",
    precioCompra: 1200,
    proveedorCodigo: "PROV002",
    stockMinimo: 100,
    activo: true
  },
  {
    codigo: "MAT008",
    nombre: "Hebilla metálica 2 pulgadas",
    categoria: "Herraje",
    unidadMedida: "Unidad",
    precioCompra: 1500,
    proveedorCodigo: "PROV002",
    stockMinimo: 80,
    activo: true
  },
  {
    codigo: "MAT009",
    nombre: "Remache latón pequeño",
    categoria: "Herraje",
    unidadMedida: "Bolsa",
    precioCompra: 6000,
    proveedorCodigo: "PROV003",
    cantidadPorUnidad: 100,
    stockMinimo: 20,
    activo: true
  },
  {
    codigo: "MAT010",
    nombre: "Remache acero grande",
    categoria: "Herraje",
    unidadMedida: "Bolsa",
    precioCompra: 7500,
    proveedorCodigo: "PROV003",
    cantidadPorUnidad: 80,
    stockMinimo: 20,
    activo: true
  },
  {
    codigo: "MAT011",
    nombre: "Cremallera gruesa 40 cm",
    categoria: "Cremallera",
    unidadMedida: "Unidad",
    precioCompra: 2500,
    proveedorCodigo: "PROV002",
    stockMinimo: 60,
    activo: true
  },
  {
    codigo: "MAT012",
    nombre: "Cremallera fina 25 cm",
    categoria: "Cremallera",
    unidadMedida: "Unidad",
    precioCompra: 2000,
    proveedorCodigo: "PROV002",
    stockMinimo: 60,
    activo: true
  }
]);

/* -----------------------------
   2.3 STOCK (INVENTARIO)
   ----------------------------- */
db.stock.insertMany([
  {
    materialCodigo: "MAT001",
    bodega: "Principal",
    cantidadActual: 25,
    puntoReorden: 10,
    fechaUltimaActualizacion: new Date("2025-11-10")
  },
  {
    materialCodigo: "MAT002",
    bodega: "Principal",
    cantidadActual: 12,
    puntoReorden: 8,
    fechaUltimaActualizacion: new Date("2025-11-10")
  },
  {
    materialCodigo: "MAT003",
    bodega: "Principal",
    cantidadActual: 40,
    puntoReorden: 15,
    fechaUltimaActualizacion: new Date("2025-11-09")
  },
  {
    materialCodigo: "MAT004",
    bodega: "Principal",
    cantidadActual: 30,
    puntoReorden: 20,
    fechaUltimaActualizacion: new Date("2025-11-08")
  },
  {
    materialCodigo: "MAT005",
    bodega: "Principal",
    cantidadActual: 18,
    puntoReorden: 15,
    fechaUltimaActualizacion: new Date("2025-11-08")
  },
  {
    materialCodigo: "MAT006",
    bodega: "Principal",
    cantidadActual: 9,
    puntoReorden: 10,
    fechaUltimaActualizacion: new Date("2025-11-07")
  },
  {
    materialCodigo: "MAT007",
    bodega: "Principal",
    cantidadActual: 150,
    puntoReorden: 100,
    fechaUltimaActualizacion: new Date("2025-11-09")
  },
  {
    materialCodigo: "MAT008",
    bodega: "Principal",
    cantidadActual: 90,
    puntoReorden: 80,
    fechaUltimaActualizacion: new Date("2025-11-09")
  },
  {
    materialCodigo: "MAT009",
    bodega: "Principal",
    cantidadActual: 25,
    puntoReorden: 20,
    fechaUltimaActualizacion: new Date("2025-11-06")
  },
  {
    materialCodigo: "MAT010",
    bodega: "Principal",
    cantidadActual: 22,
    puntoReorden: 20,
    fechaUltimaActualizacion: new Date("2025-11-06")
  },
  {
    materialCodigo: "MAT011",
    bodega: "Principal",
    cantidadActual: 70,
    puntoReorden: 60,
    fechaUltimaActualizacion: new Date("2025-11-05")
  },
  {
    materialCodigo: "MAT012",
    bodega: "Principal",
    cantidadActual: 65,
    puntoReorden: 60,
    fechaUltimaActualizacion: new Date("2025-11-05")
  }
]);

/* -----------------------------
   2.4 PRODUCTOS 
   Nota: en la práctica se cargaron 75 productos.
   Aquí se incluyen algunos como ejemplo.
   ----------------------------- */
db.productos.insertMany([
  {
    codigo: "PRD001",
    nombre: "Cubierta machete cuero café",
    tipo: "Cubierta machete",
    precioVenta: 35000,
    descripcion: "Cubierta para machete en cuero vaqueta café, reforzada.",
    materialesUsados: [
      { materialCodigo: "MAT001", cantidad: 0.6 },
      { materialCodigo: "MAT004", cantidad: 1 },
      { materialCodigo: "MAT007", cantidad: 2 }
    ]
  },
  {
    codigo: "PRD002",
    nombre: "Campeón recolector café",
    tipo: "Campeón",
    precioVenta: 80000,
    descripcion: "Campeón para recolección de café en cuero sintético reforzado.",
    materialesUsados: [
      { materialCodigo: "MAT003", cantidad: 1.2 },
      { materialCodigo: "MAT005", cantidad: 1 },
      { materialCodigo: "MAT009", cantidad: 4 }
    ]
  },
  {
    codigo: "PRD003",
    nombre: "Correa cuero negro",
    tipo: "Correa",
    precioVenta: 45000,
    descripcion: "Correa en cuero vaqueta negro con hebilla metálica.",
    materialesUsados: [
      { materialCodigo: "MAT002", cantidad: 0.4 },
      { materialCodigo: "MAT007", cantidad: 1 }
    ]
  }
]);

/* -----------------------------
   2.5 PEDIDOS A PROVEEDORES
   ----------------------------- */
db.pedidos.insertMany([
  {
    numeroPedido: "PED2025-001",
    fecha: new Date("2025-11-01"),
    proveedorCodigo: "PROV001",
    tipo: "Compra",
    estado: "Recibido",
    items: [
      { materialCodigo: "MAT001", cantidad: 15, precioUnitario: 43000 },
      { materialCodigo: "MAT002", cantidad: 10, precioUnitario: 45000 }
    ]
  },
  {
    numeroPedido: "PED2025-002",
    fecha: new Date("2025-11-02"),
    proveedorCodigo: "PROV004",
    tipo: "Compra",
    estado: "Recibido",
    items: [
      { materialCodigo: "MAT004", cantidad: 20, precioUnitario: 8800 },
      { materialCodigo: "MAT005", cantidad: 15, precioUnitario: 7800 },
      { materialCodigo: "MAT006", cantidad: 10, precioUnitario: 6800 }
    ]
  },
  {
    numeroPedido: "PED2025-003",
    fecha: new Date("2025-11-03"),
    proveedorCodigo: "PROV002",
    tipo: "Compra",
    estado: "Recibido Parcial",
    items: [
      { materialCodigo: "MAT007", cantidad: 120, precioUnitario: 1150 },
      { materialCodigo: "MAT008", cantidad: 80, precioUnitario: 1450 },
      { materialCodigo: "MAT011", cantidad: 50, precioUnitario: 2400 }
    ]
  },
  {
    numeroPedido: "PED2025-004",
    fecha: new Date("2025-11-04"),
    proveedorCodigo: "PROV003",
    tipo: "Compra",
    estado: "En tránsito",
    items: [
      { materialCodigo: "MAT009", cantidad: 30, precioUnitario: 5900 },
      { materialCodigo: "MAT010", cantidad: 25, precioUnitario: 7400 }
    ]
  }
]);

// Calcular y actualizar el total de cada pedido
db.pedidos.find().forEach(p => {
  const total = p.items.reduce((suma, i) => suma + i.cantidad * i.precioUnitario, 0);
  db.pedidos.updateOne(
    { _id: p._id },
    { $set: { total: total } }
  );
});

/* =================================================
   3. CONSULTAS BÁSICAS (CRUD)
   ================================================= */

// INSERT: nuevo material
db.materiales.insertOne({
  codigo: "MAT013",
  nombre: "Broche presión metálico",
  categoria: "Herraje",
  unidadMedida: "Unidad",
  precioCompra: 1800,
  proveedorCodigo: "PROV002",
  stockMinimo: 50,
  activo: true
});

// READ: todos los materiales
db.materiales.find();

// READ: proveedores activos
db.proveedores.find({ estado: "Activo" });

// UPDATE: cambiar precio de un material
db.materiales.updateOne(
  { codigo: "MAT001" },
  { $set: { precioCompra: 48000 } }
);

// UPDATE: eliminación lógica de un material
db.materiales.updateOne(
  { codigo: "MAT012" },
  { $set: { activo: false } }
);

// DELETE: eliminación física de un proveedor
db.proveedores.deleteOne({ codigo: "PROV005" });

/* =================================================
   4. CONSULTAS CON FILTROS Y OPERADORES
   ================================================= */

// Materiales de la categoría "Herraje"
db.materiales.find({ categoria: "Herraje" });

// Materiales con precio de compra mayor a 20.000
db.materiales.find({ precioCompra: { $gt: 20000 } });

// Stock por debajo del punto de reorden
db.stock.find({
  $expr: { $lt: ["$cantidadActual", "$puntoReorden"] }
});

// Pedidos en estado Recibido o Recibido Parcial
db.pedidos.find({
  estado: { $in: ["Recibido", "Recibido Parcial"] }
});

// Productos de tipo "Cubierta machete"
db.productos.find({ tipo: "Cubierta machete" });

/* =================================================
   5. CONSULTAS DE AGREGACIÓN (ESTADÍSTICAS)
   ================================================= */

/* 5.1 Total de pedidos y valor total comprado por proveedor */
db.pedidos.aggregate([
  {
    $group: {
      _id: "$proveedorCodigo",
      cantidadPedidos: { $count: {} },
      valorTotalComprado: { $sum: "$total" }
    }
  }
]);

/* 5.2 Cantidad de materiales por categoría */
db.materiales.aggregate([
  {
    $group: {
      _id: "$categoria",
      cantidadMateriales: { $count: {} }
    }
  }
]);

/* 5.3 Precio promedio de compra por categoría */
db.materiales.aggregate([
  {
    $group: {
      _id: "$categoria",
      precioPromedio: { $avg: "$precioCompra" }
    }
  }
]);

/* 5.4 Cantidad total en inventario por material */
db.stock.aggregate([
  {
    $group: {
      _id: "$materialCodigo",
      cantidadTotal: { $sum: "$cantidadActual" }
    }
  }
]);

/* 5.5 Cantidad de pedidos por estado */
db.pedidos.aggregate([
  {
    $group: {
      _id: "$estado",
      cantidadPedidos: { $count: {} }
    }
  }
]);

/***************************************************
 * Fin del archivo consultas_mongodb.js
 ***************************************************/
