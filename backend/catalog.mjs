export const catalog = {
  "idiomas": {
    "name": "idiomas",
    "label": "Idiomas",
    "group": "Idiomas",
    "fields": [
      {
        "name": "codigo",
        "type": "varchar",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre_nativo",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "activo",
        "type": "boolean",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "direccion",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "ltr",
          "rtl"
        ],
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "codigo"
    ],
    "readonly": false,
    "exposed": true,
    "version": false
  },
  "perfiles": {
    "name": "perfiles",
    "label": "Perfiles",
    "group": "Usuarios y permisos",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "nombre_visible",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "fotografia_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "idioma_codigo",
        "type": "varchar",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "idiomas",
          "key": "codigo",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "biografia",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "zona_horaria",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": true,
    "exposed": true,
    "version": false
  },
  "roles_usuario": {
    "name": "roles_usuario",
    "label": "Roles usuario",
    "group": "Usuarios y permisos",
    "fields": [
      {
        "name": "usuario_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "rol",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "superadmin",
          "administrador",
          "editor",
          "revisor",
          "turista"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "asignado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "usuario_id",
      "rol"
    ],
    "readonly": true,
    "exposed": true,
    "version": false
  },
  "dispositivos_usuario": {
    "name": "dispositivos_usuario",
    "label": "Dispositivos usuario",
    "group": "Reservado",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "usuario_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "instalacion_id",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "plataforma",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "android",
          "ios",
          "web"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "version_app",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ultimo_acceso",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": true,
    "exposed": false,
    "version": false
  },
  "consentimientos": {
    "name": "consentimientos",
    "label": "Consentimientos",
    "group": "Reservado",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "usuario_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "finalidad",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "ubicacion",
          "investigacion",
          "analitica",
          "marketing",
          "notificaciones"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "version_aviso",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "otorgado",
        "type": "boolean",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "confirmado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "revocado_en",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": true,
    "exposed": false,
    "version": false
  },
  "organizaciones": {
    "name": "organizaciones",
    "label": "Organizaciones",
    "group": "Territorio",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "tipo",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "comunidad",
          "municipalidad",
          "operador",
          "investigacion",
          "otro"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "correo_contacto",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "telefono_contacto",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "miembros_organizacion": {
    "name": "miembros_organizacion",
    "label": "Miembros organizacion",
    "group": "Territorio",
    "fields": [
      {
        "name": "organizacion_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "organizaciones",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "usuario_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "cargo",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "desde",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "organizacion_id",
      "usuario_id"
    ],
    "readonly": false,
    "exposed": true,
    "version": false
  },
  "divisiones_administrativas": {
    "name": "divisiones_administrativas",
    "label": "Divisiones administrativas",
    "group": "Territorio",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "padre_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "divisiones_administrativas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "nivel",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "pais",
          "region",
          "provincia",
          "distrito"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ubigeo",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "codigo_iso",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "limites",
        "type": "extensions.geometry",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "MultiPolygon,4326"
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "localidades": {
    "name": "localidades",
    "label": "Localidades",
    "group": "Territorio",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "division_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "divisiones_administrativas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "tipo",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "comunidad",
          "caserio",
          "centro_poblado",
          "acceso",
          "otro"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "ubicacion",
        "type": "extensions.geography",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "Point,4326"
      },
      {
        "name": "altitud_m",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "fuentes_datos": {
    "name": "fuentes_datos",
    "label": "Fuentes datos",
    "group": "Territorio",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "tipo",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "campo",
          "institucional",
          "proveedor_api",
          "investigacion",
          "usuario",
          "otro"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "url_referencia",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "institucion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "licencia",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "notas",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": false
  },
  "activos_multimedia": {
    "name": "activos_multimedia",
    "label": "Activos multimedia",
    "group": "Multimedia",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "proveedor",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "r2",
          "externo",
          "supabase_storage"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "contenedor",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "clave_objeto",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre_publico",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "tipo_mime",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "tamano_bytes",
        "type": "bigint",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "sha256",
        "type": "char",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ancho_px",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "alto_px",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "duracion_seg",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "licencia",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "atribucion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "alt_texto",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "visibilidad",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "publico",
          "privado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "procesamiento",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "pendiente",
          "procesando",
          "listo",
          "error"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "fecha_captura",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true,
    "select": "id,proveedor,contenedor,clave_objeto,nombre_publico,tipo_mime,tamano_bytes,sha256,ancho_px,alto_px,duracion_seg,licencia,atribucion,alt_texto,visibilidad,procesamiento,estado,fecha_captura,creado_en,actualizado_en,version"
  },
  "variantes_multimedia": {
    "name": "variantes_multimedia",
    "label": "Variantes multimedia",
    "group": "Multimedia",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "activo_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "activos_multimedia",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "perfil",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "contenedor",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "clave_objeto",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "tipo_mime",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ancho_px",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "alto_px",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "tamano_bytes",
        "type": "bigint",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "sha256",
        "type": "char",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "textos_interfaz": {
    "name": "textos_interfaz",
    "label": "Textos interfaz",
    "group": "Idiomas",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "clave",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "idioma_codigo",
        "type": "varchar",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "idiomas",
          "key": "codigo",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "valor",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "modulo",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "textos_localizados": {
    "name": "textos_localizados",
    "label": "Textos localizados",
    "group": "Idiomas",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "entidad",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "catarata",
          "ruta",
          "punto_interes",
          "especie",
          "servicio",
          "alerta",
          "experiencia_ra",
          "documento_bot",
          "ecosistema"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "entidad_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "campo",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "idioma_codigo",
        "type": "varchar",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "idiomas",
          "key": "codigo",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "contenido",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "cataratas": {
    "name": "cataratas",
    "label": "Cataratas",
    "group": "Cataratas",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "codigo_origen",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "slug",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre_alternativo",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion_general",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "division_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "divisiones_administrativas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "comunidad_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "localidades",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "ubicacion",
        "type": "extensions.geography",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "Point,4326"
      },
      {
        "name": "altitud_msnm",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "altura_catarata_m",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ancho_aproximado_m",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "caudal_estimado",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "categoria",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "Permanente",
          "Temporal"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "nivel_dificultad",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "Fácil",
          "Media",
          "Difícil"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "recomendaciones",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "restricciones",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "foto_portada_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "activos_multimedia",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "video_portada_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "activos_multimedia",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "fuente_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "fuentes_datos",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "fecha_verificacion",
        "type": "date",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado_activo",
        "type": "boolean",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "accesos_catarata": {
    "name": "accesos_catarata",
    "label": "Accesos catarata",
    "group": "Cataratas",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "catarata_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "cataratas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "localidad_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "localidades",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "instrucciones",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ubicacion",
        "type": "extensions.geography",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "Point,4326"
      },
      {
        "name": "modalidad",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "rutas": {
    "name": "rutas",
    "label": "Rutas",
    "group": "Rutas y trekking",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "codigo_origen",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "slug",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "dificultad",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "Fácil",
          "Media",
          "Difícil"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "distancia_m",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "duracion_estimada_min",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ascenso_acumulado_m",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descenso_acumulado_m",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "altitud_min_m",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "altitud_max_m",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "linea",
        "type": "extensions.geometry",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "MultiLineString,4326"
      },
      {
        "name": "sentido",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "ambos",
          "ida",
          "vuelta"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "inicio",
        "type": "extensions.geography",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "Point,4326"
      },
      {
        "name": "fin",
        "type": "extensions.geography",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "Point,4326"
      },
      {
        "name": "acceso_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "accesos_catarata",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "estado_recorrido",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "sin_verificar",
          "transitable",
          "precaucion",
          "cerrado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "indicaciones",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "medidas_seguridad",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "fuente_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "fuentes_datos",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "fecha_verificacion",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "portada_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "activos_multimedia",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "rutas_cataratas": {
    "name": "rutas_cataratas",
    "label": "Rutas cataratas",
    "group": "Rutas y trekking",
    "fields": [
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "catarata_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "cataratas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "principal",
        "type": "boolean",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "ruta_id",
      "catarata_id"
    ],
    "readonly": false,
    "exposed": true,
    "version": false
  },
  "segmentos_ruta": {
    "name": "segmentos_ruta",
    "label": "Segmentos ruta",
    "group": "Rutas y trekking",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "orden",
        "type": "integer",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "geometria",
        "type": "extensions.geometry",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "LineString,4326"
      },
      {
        "name": "distancia_m",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "superficie",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "pendiente_pct",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "dificultad",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "duracion_estimada_min",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "notas",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "puntos_ruta": {
    "name": "puntos_ruta",
    "label": "Puntos ruta",
    "group": "Rutas y trekking",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "orden",
        "type": "integer",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "codigo_origen",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ubicacion",
        "type": "extensions.geography",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "Point,4326"
      },
      {
        "name": "altitud_m",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "precision_gps_m",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "fecha_registro",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "tipo",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "inicio",
          "paso",
          "interseccion",
          "mirador",
          "descanso",
          "fin",
          "riesgo"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "nodos_navegacion": {
    "name": "nodos_navegacion",
    "label": "Nodos navegacion",
    "group": "Rutas y trekking",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "waypoint_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "puntos_ruta",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "ubicacion",
        "type": "extensions.geography",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "Point,4326"
      },
      {
        "name": "tipo",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "normal",
          "inicio",
          "fin",
          "cruce",
          "emergencia"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "aristas_navegacion": {
    "name": "aristas_navegacion",
    "label": "Aristas navegacion",
    "group": "Rutas y trekking",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "origen_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "nodos_navegacion",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "destino_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "nodos_navegacion",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "geometria",
        "type": "extensions.geometry",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "LineString,4326"
      },
      {
        "name": "distancia_m",
        "type": "numeric",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "tiempo_estimado_seg",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "bidireccional",
        "type": "boolean",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "transitable",
        "type": "boolean",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "categorias_punto_interes": {
    "name": "categorias_punto_interes",
    "label": "Categorias punto interes",
    "group": "Puntos turísticos",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "clave",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "icono",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "puntos_interes": {
    "name": "puntos_interes",
    "label": "Puntos interes",
    "group": "Puntos turísticos",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "codigo_origen",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "categoria_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "categorias_punto_interes",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ubicacion",
        "type": "extensions.geography",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "Point,4326"
      },
      {
        "name": "altitud_m",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "seguridad",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "accesibilidad",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "media_portada_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "activos_multimedia",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "fuente_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "fuentes_datos",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "fecha_verificacion",
        "type": "date",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "puntos_interes_rutas": {
    "name": "puntos_interes_rutas",
    "label": "Puntos interes rutas",
    "group": "Puntos turísticos",
    "fields": [
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "punto_interes_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "puntos_interes",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "distancia_desde_inicio_m",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "ruta_id",
      "punto_interes_id"
    ],
    "readonly": false,
    "exposed": true,
    "version": false
  },
  "ecosistemas": {
    "name": "ecosistemas",
    "label": "Ecosistemas",
    "group": "Flora y fauna",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "area",
        "type": "extensions.geometry",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "MultiPolygon,4326"
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "especies": {
    "name": "especies",
    "label": "Especies",
    "group": "Flora y fauna",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "tipo",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "flora",
          "fauna",
          "hongo",
          "otro"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre_comun",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre_cientifico",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "familia",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre_alternativo",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "habitat",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "importancia_ecologica",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "precauciones",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "conservacion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "endemica",
        "type": "boolean",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "imagen_portada_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "activos_multimedia",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "fuente_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "fuentes_datos",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "fecha_verificacion",
        "type": "date",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "avistamientos_especies": {
    "name": "avistamientos_especies",
    "label": "Avistamientos especies",
    "group": "Flora y fauna",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "especie_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "especies",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "ecosistema_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "ecosistemas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "ubicacion",
        "type": "extensions.geography",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "Point,4326"
      },
      {
        "name": "fecha_observacion",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "media_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "activos_multimedia",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "observador_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "evidencia",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "confianza",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "pendiente",
          "verificado",
          "descartado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "fuente_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "fuentes_datos",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "especies_rutas": {
    "name": "especies_rutas",
    "label": "Especies rutas",
    "group": "Flora y fauna",
    "fields": [
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "especie_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "especies",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "comentario",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "ruta_id",
      "especie_id"
    ],
    "readonly": false,
    "exposed": true,
    "version": false
  },
  "capas_geograficas": {
    "name": "capas_geograficas",
    "label": "Capas geograficas",
    "group": "Mapas y relieves",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "tipo",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "vectorial",
          "raster",
          "relieve_dem",
          "sombreado",
          "ortofoto",
          "curvas_nivel",
          "pendiente",
          "modelo_3d",
          "otro"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "extension_area",
        "type": "extensions.geometry",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "MultiPolygon,4326"
      },
      {
        "name": "sistema_referencia",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "resolucion_m",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "archivo_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "activos_multimedia",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "url_plantilla_teselas",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "fuente_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "fuentes_datos",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "fecha_captura",
        "type": "date",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "fecha_actualizacion_fuente",
        "type": "date",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "licencia",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "atribucion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "capas_rutas": {
    "name": "capas_rutas",
    "label": "Capas rutas",
    "group": "Mapas y relieves",
    "fields": [
      {
        "name": "capa_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "capas_geograficas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      }
    ],
    "pk": [
      "capa_id",
      "ruta_id"
    ],
    "readonly": false,
    "exposed": true,
    "version": false
  },
  "campanas_captura": {
    "name": "campanas_captura",
    "label": "Campanas captura",
    "group": "Recorridos 360°",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "camara",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "operador_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "inicio",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "fin",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "modo",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "foto_360",
          "video_360",
          "mixto",
          "gnss"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "equipo_gps",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "metodo_georreferenciacion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "fuente_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "fuentes_datos",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "trazas_gps": {
    "name": "trazas_gps",
    "label": "Trazas gps",
    "group": "Mapas y relieves",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "campana_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "campanas_captura",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "archivo_original_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "activos_multimedia",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "linea",
        "type": "extensions.geometry",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "MultiLineString,4326"
      },
      {
        "name": "inicio",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "fin",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "equipo",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "precision_estimada_m",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "panoramas_360": {
    "name": "panoramas_360",
    "label": "Panoramas 360",
    "group": "Recorridos 360°",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "campana_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "campanas_captura",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "waypoint_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "puntos_ruta",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "orden",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ubicacion",
        "type": "extensions.geography",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "Point,4326"
      },
      {
        "name": "altitud_m",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "precision_gps_m",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "rumbo_grados",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "inclinacion_grados",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "fecha_captura",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "original_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "activos_multimedia",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "panorama_publicado_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "activos_multimedia",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "formato",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "equirectangular",
          "cubemap",
          "video_360"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "notas_calidad",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "modo_posicion",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "gps",
          "manual_verificado",
          "gnss",
          "fotogrametria"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "enlaces_panoramas": {
    "name": "enlaces_panoramas",
    "label": "Enlaces panoramas",
    "group": "Recorridos 360°",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "origen_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "panoramas_360",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "destino_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "panoramas_360",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "etiqueta",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "angulo_yaw",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "angulo_pitch",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "tipo",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "avanzar",
          "retroceder",
          "desvio",
          "punto_interes"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "hitos_panorama": {
    "name": "hitos_panorama",
    "label": "Hitos panorama",
    "group": "Recorridos 360°",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "panorama_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "panoramas_360",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "punto_interes_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "puntos_interes",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "especie_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "especies",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "titulo",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "yaw",
        "type": "numeric",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "pitch",
        "type": "numeric",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "icono",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "enlace_url",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "experiencias_ra": {
    "name": "experiencias_ra",
    "label": "Experiencias ra",
    "group": "Realidad aumentada",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "tipo",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "orientacion",
          "interpretacion",
          "seguridad",
          "educacion",
          "otro"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "escena_inicio_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "panoramas_360",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "requiere_red",
        "type": "boolean",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "requerimientos_dispositivo",
        "type": "jsonb",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "modelos_ra": {
    "name": "modelos_ra",
    "label": "Modelos ra",
    "group": "Realidad aumentada",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "archivo_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "activos_multimedia",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "formato",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "glb",
          "gltf",
          "usdz",
          "fbx",
          "imagen",
          "audio",
          "video"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "plataforma",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "android",
          "ios",
          "ambos"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "tamano_escala_m",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "poligonos",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "licencia",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "anclajes_ra": {
    "name": "anclajes_ra",
    "label": "Anclajes ra",
    "group": "Realidad aumentada",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "experiencia_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "experiencias_ra",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "modelo_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "modelos_ra",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "punto_interes_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "puntos_interes",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "posicion",
        "type": "extensions.geography",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "Point,4326"
      },
      {
        "name": "altitud_m",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "rumbo_grados",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "radio_activacion_m",
        "type": "numeric",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "precision_requerida_m",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "etiqueta",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "instrucciones",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "fallback_texto",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "tipo_anclaje",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "geografico",
          "imagen",
          "marcador",
          "manual"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "paquetes_offline": {
    "name": "paquetes_offline",
    "label": "Paquetes offline",
    "group": "Offline",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "version_paquete",
        "type": "integer",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "idioma_codigo",
        "type": "varchar",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "idiomas",
          "key": "codigo",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "plataforma",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "android",
          "ios",
          "ambos"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "tamano_total_bytes",
        "type": "bigint",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "sha256_manifiesto",
        "type": "char",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "manifiesto_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "activos_multimedia",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "version_minima_app",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "publicado_en",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descontinuado_en",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "recursos_paquete": {
    "name": "recursos_paquete",
    "label": "Recursos paquete",
    "group": "Offline",
    "fields": [
      {
        "name": "paquete_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "paquetes_offline",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "activo_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "activos_multimedia",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "obligatorio",
        "type": "boolean",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "prioridad",
        "type": "smallint",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "paquete_id",
      "activo_id"
    ],
    "readonly": false,
    "exposed": true,
    "version": false
  },
  "categorias_servicio": {
    "name": "categorias_servicio",
    "label": "Categorias servicio",
    "group": "Servicios turísticos",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "clave",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "icono",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "prestadores_servicios": {
    "name": "prestadores_servicios",
    "label": "Prestadores servicios",
    "group": "Servicios turísticos",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "organizacion_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "organizaciones",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ubicacion",
        "type": "extensions.geography",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "Point,4326"
      },
      {
        "name": "comunidad_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "localidades",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "telefono_publico",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "web_publica",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "correo_publico",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "verificado",
        "type": "boolean",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ultima_verificacion",
        "type": "date",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "imagen_portada_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "activos_multimedia",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "servicios_ofrecidos": {
    "name": "servicios_ofrecidos",
    "label": "Servicios ofrecidos",
    "group": "Servicios turísticos",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "prestador_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "prestadores_servicios",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "categoria_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "categorias_servicio",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "precio_referencial",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "moneda",
        "type": "char",
        "required": false,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "requiere_reserva",
        "type": "boolean",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "duracion_min",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ultima_verificacion",
        "type": "date",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "horarios_servicio": {
    "name": "horarios_servicio",
    "label": "Horarios servicio",
    "group": "Servicios turísticos",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "prestador_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "prestadores_servicios",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "servicio_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "servicios_ofrecidos",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "dia_semana",
        "type": "smallint",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "apertura",
        "type": "time",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "cierre",
        "type": "time",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "cerrado",
        "type": "boolean",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "observacion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": false
  },
  "servicios_rutas": {
    "name": "servicios_rutas",
    "label": "Servicios rutas",
    "group": "Servicios turísticos",
    "fields": [
      {
        "name": "servicio_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "servicios_ofrecidos",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "notas",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "servicio_id",
      "ruta_id"
    ],
    "readonly": false,
    "exposed": true,
    "version": false
  },
  "fuentes_meteorologicas": {
    "name": "fuentes_meteorologicas",
    "label": "Fuentes meteorologicas",
    "group": "Clima",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "proveedor",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "url_documentacion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "licencia",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "intervalo_min",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ultima_sincronizacion",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "configuracion_publica",
        "type": "jsonb",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "activo",
        "type": "boolean",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": false
  },
  "estaciones_meteorologicas": {
    "name": "estaciones_meteorologicas",
    "label": "Estaciones meteorologicas",
    "group": "Clima",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "fuente_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "fuentes_meteorologicas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "codigo_proveedor",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ubicacion",
        "type": "extensions.geography",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "Point,4326"
      },
      {
        "name": "altitud_m",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "tipo",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "fisica",
          "virtual",
          "punto_referencia"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "observaciones_clima": {
    "name": "observaciones_clima",
    "label": "Observaciones clima",
    "group": "Clima",
    "fields": [
      {
        "name": "id",
        "type": "bigint",
        "required": true,
        "default": false,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estacion_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "estaciones_meteorologicas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "observado_en",
        "type": "timestamptz",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "registrado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "temperatura_c",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "humedad_pct",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "precipitacion_mm",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "viento_kmh",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "direccion_viento_grados",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "presion_hpa",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "calidad",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "sin_verificar",
          "verificado",
          "estimado"
        ],
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": false
  },
  "pronosticos_clima": {
    "name": "pronosticos_clima",
    "label": "Pronosticos clima",
    "group": "Clima",
    "fields": [
      {
        "name": "id",
        "type": "bigint",
        "required": true,
        "default": false,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estacion_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "estaciones_meteorologicas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "emitido_en",
        "type": "timestamptz",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "valido_para",
        "type": "timestamptz",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "temperatura_c",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "prob_lluvia_pct",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "precipitacion_mm",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "viento_kmh",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "proveedor_ref",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "condiciones_sendero": {
    "name": "condiciones_sendero",
    "label": "Condiciones sendero",
    "group": "Clima",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "segmento_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "segmentos_ruta",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "observado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "vigente_hasta",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "piso",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "visibilidad",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "lluvia",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nivel_riesgo",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "bajo",
          "moderado",
          "alto",
          "critico"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "verificado_por",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "fuente_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "fuentes_datos",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "tipos_riesgo": {
    "name": "tipos_riesgo",
    "label": "Tipos riesgo",
    "group": "Seguridad y alertas",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "clave",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "icono",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "riesgos_ruta": {
    "name": "riesgos_ruta",
    "label": "Riesgos ruta",
    "group": "Seguridad y alertas",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "tipo_riesgo_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "tipos_riesgo",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "ubicacion",
        "type": "extensions.geography",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "Point,4326"
      },
      {
        "name": "tramo_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "segmentos_ruta",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "prevencion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nivel",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "bajo",
          "moderado",
          "alto",
          "critico"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "fecha_verificacion",
        "type": "date",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "fuente_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "fuentes_datos",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "alertas": {
    "name": "alertas",
    "label": "Alertas",
    "group": "Seguridad y alertas",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "titulo",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "tipo",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "clima",
          "sendero",
          "seguridad",
          "mantenimiento",
          "servicio",
          "otro"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "nivel",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "informativa",
          "precaucion",
          "alta",
          "critica"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "catarata_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "cataratas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "punto_interes_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "puntos_interes",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "ubicacion",
        "type": "extensions.geography",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "Point,4326"
      },
      {
        "name": "valido_desde",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "valido_hasta",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "verificado_en",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "verificado_por",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "fuente_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "fuentes_datos",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "cierres_ruta": {
    "name": "cierres_ruta",
    "label": "Cierres ruta",
    "group": "Seguridad y alertas",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "tramo_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "segmentos_ruta",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "motivo",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "desde",
        "type": "timestamptz",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "hasta",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "alerta_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "alertas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "autorizado_por",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "contactos_emergencia": {
    "name": "contactos_emergencia",
    "label": "Contactos emergencia",
    "group": "Seguridad y alertas",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "institucion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "tipo",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "policia",
          "salud",
          "bomberos",
          "rescate",
          "comunidad",
          "otro"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "telefono",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ubicacion",
        "type": "extensions.geography",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "Point,4326"
      },
      {
        "name": "division_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "divisiones_administrativas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "observaciones",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "verificado_en",
        "type": "date",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "itinerarios": {
    "name": "itinerarios",
    "label": "Itinerarios",
    "group": "Recomendaciones",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "duracion_dias",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "perfil",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "recomendaciones",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "portada_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "activos_multimedia",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "itinerario_etapas": {
    "name": "itinerario_etapas",
    "label": "Itinerario etapas",
    "group": "Recomendaciones",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "itinerario_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "itinerarios",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "dia",
        "type": "integer",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "orden",
        "type": "integer",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "punto_interes_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "puntos_interes",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "catarata_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "cataratas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "preguntas_frecuentes": {
    "name": "preguntas_frecuentes",
    "label": "Preguntas frecuentes",
    "group": "Bot",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "pregunta",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "respuesta",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "categoria",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "orden",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "documentos_conocimiento_bot": {
    "name": "documentos_conocimiento_bot",
    "label": "Documentos conocimiento bot",
    "group": "Bot",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "titulo",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "contenido",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "idioma_codigo",
        "type": "varchar",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "idiomas",
          "key": "codigo",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "catarata_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "cataratas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "fuente_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "fuentes_datos",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "aprobado_por",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "aprobado_en",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "valido_hasta",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "fragmentos_conocimiento_bot": {
    "name": "fragmentos_conocimiento_bot",
    "label": "Fragmentos conocimiento bot",
    "group": "Bot",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "documento_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "documentos_conocimiento_bot",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "orden",
        "type": "integer",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "texto",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "tokens_estimados",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "checksum",
        "type": "char",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "indexacion_estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "pendiente",
          "indexado",
          "error"
        ],
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": false
  },
  "prompts_bot": {
    "name": "prompts_bot",
    "label": "Prompts bot",
    "group": "Bot",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombre",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version_prompt",
        "type": "integer",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "instrucciones",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "idioma_codigo",
        "type": "varchar",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "idiomas",
          "key": "codigo",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "activo",
        "type": "boolean",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": false
  },
  "conversaciones_bot": {
    "name": "conversaciones_bot",
    "label": "Conversaciones bot",
    "group": "Reservado",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "usuario_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "dispositivo_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "dispositivos_usuario",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "idioma_codigo",
        "type": "varchar",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "idiomas",
          "key": "codigo",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "titulo",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "iniciada_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "finalizada_en",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "conservar_hasta",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": true,
    "exposed": false,
    "version": false
  },
  "mensajes_bot": {
    "name": "mensajes_bot",
    "label": "Mensajes bot",
    "group": "Reservado",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "conversacion_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "conversaciones_bot",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "usuario_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "rol",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "usuario",
          "asistente",
          "sistema"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "texto",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "idioma_codigo",
        "type": "varchar",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "idiomas",
          "key": "codigo",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "generado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "token_entrada",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "token_salida",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "contiene_alerta",
        "type": "boolean",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "fuentes_usadas",
        "type": "jsonb",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": true,
    "exposed": false,
    "version": false
  },
  "valoraciones_bot": {
    "name": "valoraciones_bot",
    "label": "Valoraciones bot",
    "group": "Reservado",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "usuario_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "mensaje_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "mensajes_bot",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "puntuacion",
        "type": "smallint",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "comentario",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": true,
    "exposed": false,
    "version": false
  },
  "favoritos_usuario": {
    "name": "favoritos_usuario",
    "label": "Favoritos usuario",
    "group": "Reservado",
    "fields": [
      {
        "name": "usuario_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "usuario_id",
      "ruta_id"
    ],
    "readonly": true,
    "exposed": false,
    "version": false
  },
  "recorridos_usuario": {
    "name": "recorridos_usuario",
    "label": "Recorridos usuario",
    "group": "Reservado",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "usuario_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "iniciado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "finalizado_en",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "distancia_registrada_m",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "duracion_seg",
        "type": "integer",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "iniciado",
          "pausado",
          "completado",
          "cancelado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "precision_media_gps_m",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": true,
    "exposed": false,
    "version": false
  },
  "muestras_ubicacion_usuario": {
    "name": "muestras_ubicacion_usuario",
    "label": "Muestras ubicacion usuario",
    "group": "Reservado",
    "fields": [
      {
        "name": "id",
        "type": "bigint",
        "required": true,
        "default": false,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "usuario_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "recorrido_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "recorridos_usuario",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "capturado_en",
        "type": "timestamptz",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ubicacion",
        "type": "extensions.geography",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "Point,4326"
      },
      {
        "name": "altitud_m",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "precision_m",
        "type": "numeric",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": true,
    "exposed": false,
    "version": false
  },
  "reportes_turistas": {
    "name": "reportes_turistas",
    "label": "Reportes turistas",
    "group": "Reservado",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "usuario_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "punto_interes_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "puntos_interes",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "tipo",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "seguridad",
          "senializacion",
          "sendero",
          "flora_fauna",
          "servicio",
          "informacion",
          "otro"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ubicacion",
        "type": "extensions.geography",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": "Point,4326"
      },
      {
        "name": "fecha_ocurrencia",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado_revision",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "pendiente",
          "en_revision",
          "validado",
          "descartado",
          "resuelto"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "revisado_por",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "revisado_en",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "respuesta_administrador",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": true,
    "exposed": false,
    "version": false
  },
  "multimedia_reportes": {
    "name": "multimedia_reportes",
    "label": "Multimedia reportes",
    "group": "Reservado",
    "fields": [
      {
        "name": "reporte_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "reportes_turistas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "activo_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "activos_multimedia",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      }
    ],
    "pk": [
      "reporte_id",
      "activo_id"
    ],
    "readonly": true,
    "exposed": false,
    "version": false
  },
  "valoraciones_rutas": {
    "name": "valoraciones_rutas",
    "label": "Valoraciones rutas",
    "group": "Reservado",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "usuario_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "calificacion",
        "type": "smallint",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "comentario",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado_moderacion",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "pendiente",
          "aprobado",
          "rechazado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": true,
    "exposed": false,
    "version": false
  },
  "descargas_offline": {
    "name": "descargas_offline",
    "label": "Descargas offline",
    "group": "Reservado",
    "fields": [
      {
        "name": "usuario_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "dispositivo_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "dispositivos_usuario",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "paquete_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "paquetes_offline",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "instalado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ultimo_uso_en",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "descargando",
          "instalado",
          "error",
          "eliminado"
        ],
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "dispositivo_id",
      "paquete_id"
    ],
    "readonly": true,
    "exposed": false,
    "version": false
  },
  "notificaciones_usuario": {
    "name": "notificaciones_usuario",
    "label": "Notificaciones usuario",
    "group": "Reservado",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "usuario_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "titulo",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "cuerpo",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "tipo",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "alerta_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "alertas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "enviada_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "leida_en",
        "type": "timestamptz",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "datos",
        "type": "jsonb",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": true,
    "exposed": false,
    "version": false
  },
  "contenido_web": {
    "name": "contenido_web",
    "label": "Contenido web",
    "group": "Web y aplicativo",
    "fields": [
      {
        "name": "id",
        "type": "uuid",
        "required": true,
        "default": true,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "clave",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "seccion",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "titulo",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "subtitulo",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "cuerpo",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "archivo_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "activos_multimedia",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "orden",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "configuracion",
        "type": "jsonb",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "configuracion_publica": {
    "name": "configuracion_publica",
    "label": "Configuracion publica",
    "group": "Web y aplicativo",
    "fields": [
      {
        "name": "clave",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "valor",
        "type": "jsonb",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "clave"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "funciones_activas": {
    "name": "funciones_activas",
    "label": "Funciones activas",
    "group": "Web y aplicativo",
    "fields": [
      {
        "name": "clave",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "habilitada",
        "type": "boolean",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "plataforma",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "descripcion",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "estado",
        "type": "text",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": [
          "borrador",
          "revision",
          "publicado",
          "archivado"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actualizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "version",
        "type": "integer",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "clave"
    ],
    "readonly": false,
    "exposed": true,
    "version": true
  },
  "eventos_analitica": {
    "name": "eventos_analitica",
    "label": "Eventos analitica",
    "group": "Reservado",
    "fields": [
      {
        "name": "id",
        "type": "bigint",
        "required": true,
        "default": false,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "evento",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "modulo",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "usuario_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "sesion_anonima",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "ruta_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "rutas",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "plataforma",
        "type": "text",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "creado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "propiedades_no_sensibles",
        "type": "jsonb",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": true,
    "exposed": false,
    "version": false
  },
  "eventos_cambio_publico": {
    "name": "eventos_cambio_publico",
    "label": "Eventos cambio publico",
    "group": "Auditoría",
    "fields": [
      {
        "name": "id",
        "type": "bigint",
        "required": true,
        "default": false,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "entidad",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "entidad_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "accion",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "actualizar",
          "eliminar"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "version_entidad",
        "type": "integer",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "registrado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": true,
    "exposed": true,
    "version": false
  },
  "cursores_sincronizacion": {
    "name": "cursores_sincronizacion",
    "label": "Cursores sincronizacion",
    "group": "Reservado",
    "fields": [
      {
        "name": "usuario_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "dispositivo_id",
        "type": "uuid",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "dispositivos_usuario",
          "key": "id",
          "schema": "public"
        },
        "geometry": null
      },
      {
        "name": "ultimo_evento_publico",
        "type": "bigint",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "sincronizado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "usuario_id",
      "dispositivo_id"
    ],
    "readonly": true,
    "exposed": false,
    "version": false
  },
  "auditoria_administrativa": {
    "name": "auditoria_administrativa",
    "label": "Auditoria administrativa",
    "group": "Auditoría",
    "fields": [
      {
        "name": "id",
        "type": "bigint",
        "required": true,
        "default": false,
        "generated": true,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "actor_id",
        "type": "uuid",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": {
          "table": "users",
          "key": "id",
          "schema": "auth"
        },
        "geometry": null
      },
      {
        "name": "tabla_afectada",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "registro_id",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "operacion",
        "type": "text",
        "required": true,
        "default": false,
        "generated": false,
        "locked": false,
        "options": [
          "INSERT",
          "UPDATE",
          "DELETE"
        ],
        "ref": null,
        "geometry": null
      },
      {
        "name": "nombres_columnas",
        "type": "text[]",
        "required": false,
        "default": false,
        "generated": false,
        "locked": false,
        "options": null,
        "ref": null,
        "geometry": null
      },
      {
        "name": "registrado_en",
        "type": "timestamptz",
        "required": true,
        "default": true,
        "generated": false,
        "locked": true,
        "options": null,
        "ref": null,
        "geometry": null
      }
    ],
    "pk": [
      "id"
    ],
    "readonly": true,
    "exposed": true,
    "version": false
  }
};
