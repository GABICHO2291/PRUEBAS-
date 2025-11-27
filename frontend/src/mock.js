// Mock data para la aplicación de Diabetes Care HVQ

export const diabetesInfo = {
  conceptosBasicos: {
    queEsDiabetes: {
      titulo: "¿Qué es la diabetes?",
      contenido: "La diabetes es una enfermedad crónica que aparece cuando el páncreas no produce suficiente insulina o cuando el organismo no utiliza eficazmente la insulina que produce.",
      contenido2: "La insulina es una hormona que regula el azúcar en la sangre. El efecto de la diabetes no controlado es la hiperglucemia (aumento del azúcar en sangre), que con el tiempo daña gravemente muchos órganos y sistemas.",
      datosImportantes: [
        "Más de 400 millones de personas viven con diabetes en el mundo",
        "La diabetes es una de las principales causas de ceguera, insuficiencia renal, infarto, accidente cerebrovascular y amputación.",
        "Con un diagnóstico temprano y tratamiento adecuado, se puede vivir una vida plena"
      ]
    },
    tiposDiabetes: {
      titulo: "Tipos de diabetes",
      descripcion: "Existen diferentes tipos de diabetes, cada uno con características y tratamientos específicos. Es importante conocer las diferencias para entender mejor tu condición.",
      tipos: [
        {
          nombre: "Diabetes Tipo 1",
          color: "red",
          descripcion: "El páncreas produce poca o ninguna insulina.",
          caracteristicas: [
            "Generalmente se desarrolla en niños y adultos jóvenes.",
            "Representa el 5-10% de todos los casos de diabetes.",
            "Requiere inyecciones diarias de insulina.",
            "No se puede prevenir con el estilo de vida actual."
          ]
        },
        {
          nombre: "Diabetes Tipo 2",
          color: "blue",
          descripcion: "El cuerpo no produce suficiente insulina o no la usa eficazmente.",
          caracteristicas: [
            "Es el tipo más común (90-95% de los casos)",
            "Puede prevenirse o retrasarse con estilo de vida saludable",
            "Generalmente se desarrolla en adultos mayores de 40 años.",
            "Se puede manejar con dieta, ejercicio y medicamentos."
          ]
        },
        {
          nombre: "Diabetes Gestacional",
          color: "green",
          descripcion: "Se desarrolla durante el embarazo.",
          caracteristicas: [
            "Aparece durante el embarazo en mujeres sin diabetes previa.",
            "Generalmente desaparece después del parto.",
            "Aumenta el riesgo de complicaciones en el parto.",
            "Aumenta el riesgo de desarrollar diabetes tipo 2 más tarde"
          ]
        }
      ],
      resumen: [
        {
          tipo: "Tipo 1",
          porcentaje: "5-10% de casos",
          descripcion: "Autoinmune, requiere insulina desde el diagnóstico",
          color: "red"
        },
        {
          tipo: "Tipo 2",
          porcentaje: "90-95% de casos",
          descripcion: "Más comunes, relacionados con el estilo de vida",
          color: "blue"
        },
        {
          tipo: "G.S.",
          porcentaje: "Durante embarazo",
          descripcion: "Temporal, pero aumenta riesgo futuro",
          color: "green"
        }
      ]
    }
  },
  factoresRiesgo: {
    titulo: "Factores de riesgo",
    descripcion: "Algunos factores aumentan la probabilidad de desarrollar diabetes tipo 2. Conocerlos te ayuda a tomar medidas preventivas.",
    noModificables: [
      {
        titulo: "Tener más edad",
        descripcion: "A mayor edad, más riesgo"
      },
      {
        titulo: "Haber tenido niveles altos de azúcar en el pasado",
        descripcion: "Como diabetes en el embarazo"
      },
      {
        titulo: "Tener familiares con diabetes",
        descripcion: "Padres o hermanos"
      },
      {
        titulo: "Ser de origen latinoamericano o afrodescendiente",
        descripcion: "Grupos étnicos con mayor predisposición"
      },
      {
        titulo: "Usar medicamentos como los corticoides",
        descripcion: "Por largo tiempo"
      }
    ],
    modificables: [
      {
        titulo: "Tener sobrepeso u obesidad",
        descripcion: "Exceso de peso corporal"
      },
      {
        titulo: "No hacer ejercicio o moverse poco",
        descripcion: "Falta de actividad física regular"
      },
      {
        titulo: "Fumar",
        descripcion: "El tabaco aumenta el riesgo"
      },
      {
        titulo: "Tener la presión alta",
        descripcion: "Hipertensión arterial"
      },
      {
        titulo: "Tener el colesterol alto",
        descripcion: "Más colesterol \"malo\" y menos \"bueno\""
      },
      {
        titulo: "Comer de forma poco saludable",
        descripcion: "Alimentación inadecuada"
      },
      {
        titulo: "Tener prediabetes",
        descripcion: "Azúcar alta, pero no tanto como para ser diabetes"
      }
    ],
    buenasNoticias: "Muchos de estos factores de riesgo pueden modificarse con cambios en el estilo de vida. Una alimentación saludable, actividad física regular y mantener un peso adecuado pueden reducir significativamente el riesgo de desarrollar diabetes tipo 2."
  },
  sintomas: {
    titulo: "Síntomas de la diabetes",
    descripcion: "Los síntomas de la diabetes pueden desarrollarse gradualmente. Es importante conocerlos para buscar atención médica oportuna.",
    importante: "Algunas personas con diabetes tipo 2 no presentan síntomas evidentes. Por eso es importante realizarse chequeos médicos regulares, especialmente si tienes factores de riesgo.",
    sintomasComunes: [
      {
        titulo: "Sed excesiva",
        descripcion: "Necesidad constante de beber agua, más de lo habitual."
      },
      {
        titulo: "Micción frecuente",
        descripcion: "Necesidad de orinar con mayor frecuencia, especialmente por la noche."
      },
      {
        titulo: "Hambre extrema",
        descripcion: "Sensación de hambre constante, incluso después de comer."
      },
      {
        titulo: "Pérdida de peso",
        descripcion: "Pérdida de peso inexplicable sin cambios en la dieta."
      },
      {
        titulo: "Fatiga",
        descripcion: "Cansancio extremo y falta de energía constante."
      },
      {
        titulo: "Visión borrosa",
        descripcion: "Dificultad para ver claramente, visión nublada."
      },
      {
        titulo: "Heridas que no sanan",
        descripcion: "Cortes y heridas que tardan en cicatrizar."
      },
      {
        titulo: "Infecciones frecuentes",
        descripcion: "Mayor susceptibilidad a infecciones de encías, piel o vagina."
      },
      {
        titulo: "Hormigueo",
        descripcion: "Entumecimiento u hormigueo en manos y pies."
      }
    ],
    preguntaFinal: "¿Tienes estos síntomas?",
    mensajeFinal: "Si experimentas varios de estos síntomas, especialmente sed excesiva, micción frecuente y fatiga, consulta a tu médico lo antes posible. Un diagnóstico temprano es fundamental para un tratamiento efectivo."
  },
  diagnostico: {
    titulo: "Diagnóstico de la diabetes",
    descripcion: "El diagnóstico de diabetes se realiza mediante análisis de sangre específicos. Estos exámenes miden los niveles de glucosa en la sangre.",
    pruebas: [
      {
        nombre: "Glucosa en ayunas",
        descripcion: "Mide el nivel de azúcar en sangre después de no comer durante al menos 8 horas.",
        valores: "Normal: Menos de 100 mg/dL\nPrediabetes: 100-125 mg/dL\nDiabetes: 126 mg/dL o más"
      },
      {
        nombre: "Hemoglobina A1C",
        descripcion: "Mide el promedio de azúcar en sangre durante los últimos 2-3 meses.",
        valores: "Normal: Menos de 5.7%\nPrediabetes: 5.7% - 6.4%\nDiabetes: 6.5% o más"
      },
      {
        nombre: "Prueba de tolerancia oral",
        descripcion: "Mide la respuesta del cuerpo a una bebida con glucosa después de ayunar.",
        valores: "Normal: Menos de 140 mg/dL\nPrediabetes: 140-199 mg/dL\nDiabetes: 200 mg/dL o más"
      },
      {
        nombre: "Glucosa aleatoria",
        descripcion: "Prueba realizada en cualquier momento del día, sin considerar el ayuno.",
        valores: "Diabetes: 200 mg/dL o más\nJunto con síntomas de diabetes"
      }
    ],
    importancia: "Un diagnóstico temprano permite iniciar el tratamiento oportunamente y prevenir complicaciones. Si tienes factores de riesgo, consulta con tu médico sobre la frecuencia con la que debes realizarte estos exámenes."
  },
  prevencion: {
    titulo: "¿Cómo prevenir la diabetes tipo 2?",
    descripcion: "Aunque algunas personas tienen más riesgo de desarrollar diabetes tipo 2, sí es posible prevenirla o retrasar su aparición haciendo algunos cambios en el estilo de vida. Estos cambios también ayudan a sentirse mejor, tener más energía y prevenir otras enfermedades como la hipertensión o los infartos.",
    introduccion: "Aquí te damos algunos consejos importantes:",
    consejos: [
      {
        icono: "⚖️",
        titulo: "Mantenga un peso saludable",
        puntos: [
          "Si tiene sobrepeso, bajar un poco de peso ya mejora la salud.",
          "No se trata de hacer dietas extremas, sino de comer mejor y moverse más.",
          "Un pequeño cambio sostenido puede marcar la diferencia."
        ]
      },
      {
        icono: "🚶",
        titulo: "Haga actividad física todos los días",
        puntos: [
          "Caminar, bailar, subir escaleras, limpiar la casa o hacer ejercicios suaves: todo cuenta.",
          "Intente moverse al menos 30 minutos al día, 5 veces por semana.",
          "Si no puede hacerlo todo seguido, puede dividirlo en 2 o 3 momentos del día."
        ]
      },
      {
        icono: "🥗",
        titulo: "Coma saludable",
        puntos: [
          "Prefiera una alimentación variada y equilibrada, con frutas, verduras, granos integrales, legumbres, pescado y aceite de oliva.",
          "Evite los alimentos con mucha azúcar (gaseosas, dulces) y grasas malas (frituras, embutidos, manteca).",
          "Coma con horarios y mastique bien los alimentos."
        ]
      },
      {
        icono: "🚭",
        titulo: "No fume",
        puntos: [
          "Fumar aumenta el riesgo de tener diabetes, ataques al corazón y derrames cerebrales.",
          "Si fuma, trate de dejarlo. Pida ayuda a su médico o familiar para lograrlo."
        ]
      }
    ],
    recuerde: "Pequeños pasos cada día pueden mejorar su salud y prevenir complicaciones. ¡Usted puede cuidar su bienestar y vivir mejor!"
  },
  complicaciones: {
    titulo: "Complicaciones de la diabetes",
    descripcion: "La diabetes no controlada puede causar complicaciones graves a largo plazo. Sin embargo, con un buen control de la glucosa, estas complicaciones pueden prevenirse o retrasarse significativamente.",
    mensajePrevencion: "Prevención es clave",
    textoPrevencion: "La mayoría de las complicaciones de la diabetes se pueden prevenir manteniendo un buen control de los niveles de glucosa, presión arterial y colesterol, junto con un estilo de vida saludable.",
    cronicas: [
      {
        nombre: "Enfermedades cardiovasculares",
        descripcion: "La diabetes aumenta significativamente el riesgo de problemas cardíacos y accidentes cerebrovasculares.",
        detalles: "Incluye enfermedad coronaria, ataque cardíaco, estrechamiento de arterias e hipertensión."
      },
      {
        nombre: "Daño renal (nefropatía)",
        descripcion: "La diabetes puede dañar los riñones y llevar a insuficiencia renal.",
        detalles: "Puede requerir diálisis o trasplante de riñón en casos graves."
      },
      {
        nombre: "Daño ocular (retinopatía)",
        descripcion: "Puede dañar los vasos sanguíneos de la retina y causar ceguera.",
        detalles: "También aumenta el riesgo de cataratas y glaucoma."
      },
      {
        nombre: "Daño nervioso (neuropatía)",
        descripcion: "El exceso de azúcar puede dañar los nervios en todo el cuerpo.",
        detalles: "Causa hormigueo, entumecimiento, dolor o pérdida de sensibilidad, especialmente en pies y manos."
      },
      {
        nombre: "Problemas en los pies",
        descripcion: "El daño nervioso y mala circulación aumentan el riesgo de complicaciones en los pies.",
        detalles: "Las heridas pueden infectarse gravemente y, en casos severos, requerir amputación."
      },
      {
        nombre: "Problemas en la piel",
        descripcion: "Mayor susceptibilidad a infecciones bacterianas y fúngicas de la piel.",
        detalles: "Cicatrización lenta de heridas y otros problemas dermatológicos."
      },
      {
        nombre: "Problemas de audición",
        descripcion: "Los problemas auditivos son más comunes en personas con diabetes.",
        detalles: "El daño en los vasos sanguíneos y nervios del oído interno puede causar pérdida auditiva."
      }
    ],
    comoPrevenirTitulo: "Cómo prevenir complicaciones",
    comoPrevenir: [
      "Mantener los niveles de glucosa en sangre dentro del rango objetivo",
      "Controlar la presión arterial y el colesterol",
      "Realizar chequeos médicos regulares",
      "Mantener un estilo de vida saludable con dieta balanceada y ejercicio",
      "No fumar y limitar el consumo de alcohol",
      "Cuidar diariamente los pies y la piel"
    ]
  }
};

export const apoyoEmocional = {
  articulos: [
    {
      id: 1,
      titulo: "Aspectos emocionales en el diagnóstico y tratamiento de la diabetes",
      categoria: "Emocional",
      descripcion: "Guía completa sobre cómo manejar las emociones tras el diagnóstico y durante el tratamiento de la diabetes.",
      fuente: "Revista Diabetes",
      pdfUrl: "https://www.revistadiabetes.org/psicologia/aspectos-emocionales-en-el-diagnostico-y-tratamiento-de-la-diabetes/"
    },
    {
      id: 2,
      titulo: "Guía de intervención psicológica en diabetes",
      categoria: "Emocional",
      descripcion: "Orientación sobre manejo del estrés, ansiedad y la aceptación de la enfermedad desde la perspectiva psicológica.",
      fuente: "Colegio de Psicólogos de Castilla y León",
      pdfUrl: "https://www.copcyl.es/wp-content/uploads/2020/11/Gui%CC%81a-orientativa-sobre-la-intervencio%CC%81n-del-psico%CC%81logo-en-el-a%CC%81mbito-de-diabetes-1.pdf"
    },
    {
      id: 3,
      titulo: "Relación entre ansiedad y bienestar espiritual en diabetes",
      categoria: "Espiritual",
      descripcion: "Estudio sobre cómo el bienestar espiritual contribuye a la autotrascendencia y manejo emocional de la diabetes.",
      fuente: "Academia.edu",
      pdfUrl: "https://www.academia.edu/98396044/Relaci%C3%B3n_entre_nivel_de_ansiedad_y_bienestar_espiritual_en_pacientes_con_diabetes_del_hospital_distrital_Vista_Alegre_V%C3%ADctor_Larco_2019"
    },
    {
      id: 4,
      titulo: "Estrategias de afrontamiento en pacientes con diabetes tipo 2",
      categoria: "Emocional",
      descripcion: "Principales estrategias que usan los pacientes para manejar el estrés y emociones relacionadas con la enfermedad.",
      fuente: "Dialnet",
      pdfUrl: "https://dialnet.unirioja.es/descarga/articulo/9540928.pdf"
    },
    {
      id: 5,
      titulo: "Psicología y Diabetes - Guía SED",
      categoria: "Emocional",
      descripcion: "Guía completa de la Sociedad Española de Diabetes sobre el apoyo psicológico en el manejo de la diabetes.",
      fuente: "Sociedad Española de Diabetes",
      pdfUrl: "https://www.infocop.es/wp-content/uploads/2023/11/psicologia_diabetes_SED-Digital.pdf"
    },
    {
      id: 6,
      titulo: "Ansiedad y depresión en pacientes con diabetes",
      categoria: "Emocional",
      descripcion: "Análisis sobre cómo la ansiedad y depresión afectan la aceptación y control de la diabetes, y estrategias de manejo.",
      fuente: "SciELO Cuba",
      pdfUrl: "http://scielo.sld.cu/scielo.php?script=sci_arttext&pid=S1608-89212014000300009"
    }
  ]
};

export const tecnicasControl = [
  {
    id: 1,
    titulo: "Monitoreo de glucosa",
    icono: "Activity",
    descripcion: "Aprende cómo y cuándo medir tus niveles de glucosa",
    contenido: "El monitoreo regular de glucosa es fundamental para el control de la diabetes. Aprende a usar tu glucómetro correctamente y registra tus resultados."
  },
  {
    id: 2,
    titulo: "Alimentación saludable",
    icono: "Apple",
    descripcion: "Plan de alimentación balanceado para controlar la diabetes",
    contenido: "Una alimentación saludable es clave. Enfócate en vegetales, proteínas magras, granos integrales y controla las porciones de carbohidratos."
  },
  {
    id: 3,
    titulo: "Ejercicio físico",
    icono: "Heart",
    descripcion: "Actividad física adecuada para tu condición",
    contenido: "El ejercicio ayuda a controlar la glucosa y mejora tu salud general. Consulta con tu médico antes de iniciar un programa de ejercicios."
  },
  {
    id: 4,
    titulo: "Medicación",
    icono: "Pill",
    descripcion: "Uso correcto de medicamentos e insulina",
    contenido: "Toma tus medicamentos según lo prescrito. Si usas insulina, aprende la técnica correcta de inyección y almacenamiento."
  }
];

export const juegosEducativos = [
  {
    id: 1,
    titulo: "Quiz de Conocimientos",
    descripcion: "Pon a prueba lo que has aprendido sobre diabetes",
    tipo: "quiz",
    preguntas: [
      {
        pregunta: "¿Qué porcentaje de casos de diabetes corresponde al Tipo 2?",
        opciones: ["5-10%", "50-60%", "90-95%", "100%"],
        respuestaCorrecta: 2
      },
      {
        pregunta: "¿Cuál de estos es un síntoma común de la diabetes?",
        opciones: ["Dolor de cabeza", "Sed excesiva", "Fiebre", "Tos"],
        respuestaCorrecta: 1
      },
      {
        pregunta: "¿Qué hormona regula el azúcar en la sangre?",
        opciones: ["Adrenalina", "Insulina", "Melatonina", "Serotonina"],
        respuestaCorrecta: 1
      }
    ]
  },
  {
    id: 2,
    titulo: "Planificador de Comidas",
    descripcion: "Aprende a planificar comidas saludables",
    tipo: "planificador"
  },
  {
    id: 3,
    titulo: "Calculadora de Carbohidratos",
    descripcion: "Calcula los carbohidratos en tus comidas",
    tipo: "calculadora"
  }
];