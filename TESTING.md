# 🧪 PRUEBAS DEL SISTEMA MULTI-SÍLABO

## ✅ PREPARACIÓN

### **1. Backend corriendo:**
```bash
cd agent-education
python main_v4_rag.py
```

Deberías ver:
```
✅ Sílabos cargados: 2
🎯 Sílabo activo: Historia del Perú Contemporáneo
```

### **2. Frontend corriendo:**
```bash
cd agent-education-frontend
npm run dev
```

Abre: http://localhost:3000

---

## 🎯 PRUEBAS FUNCIONALES

### **TEST 1: Verificar Dropdown**

**Acción:**
- Abre http://localhost:3000
- Busca el dropdown en el header (junto al ícono de libro 📚)

**Resultado esperado:**
```
┌─────────────────────────────────────────────┐
│  🤖 Edu-Nexus  📚 [Historia del Perú ▼] 🗑️  │
└─────────────────────────────────────────────┘
```

**Opciones en el dropdown:**
- Historia del Perú Contemporáneo
- Ciencia de Datos (Data Science)

---

### **TEST 2: Consulta con Historia (por defecto)**

**Acción:**
1. Sin cambiar el dropdown (debe estar en "Historia")
2. Escribe: `¿Cuáles son las unidades del curso?`
3. Envía

**Resultado esperado:**
```
El bot responde con las 4 unidades de Historia del Perú:
- Unidad 1: La Independencia y la Inestabilidad (1821-1845)
- Unidad 2: El Primer Civilismo y la Guerra del Pacífico
- Unidad 3: La República Aristocrática
- Unidad 4: El Oncenio de Leguía
```

---

### **TEST 3: Cambiar a Data Science**

**Acción:**
1. Click en el dropdown
2. Selecciona "Ciencia de Datos (Data Science)"
3. Observa que el chat se limpia automáticamente

**Resultado esperado:**
- Dropdown cambia a "Ciencia de Datos (Data Science)"
- Mensajes anteriores desaparecen
- Chat vuelve al estado inicial

---

### **TEST 4: Consulta con Data Science**

**Acción:**
1. Con "Data Science" seleccionado
2. Escribe: `¿Cuáles son las unidades del curso?`
3. Envía

**Resultado esperado:**
```
El bot responde con las 4 unidades de Data Science:
- Unidad 1: Fundamentos de Data Science y Python
- Unidad 2: Machine Learning Supervisado
- Unidad 3: Machine Learning No Supervisado y Feature Engineering
- Unidad 4: Deep Learning y Despliegue de Modelos
```

---

### **TEST 5: Generar Rúbrica con Historia**

**Acción:**
1. Cambia dropdown a "Historia del Perú Contemporáneo"
2. Click en botón "Generar rúbrica"
3. Envía

**Resultado esperado:**
```
Rúbrica para evaluar la Unidad 1: La Independencia y la Inestabilidad
Con criterios relacionados a:
- Análisis de fuentes históricas
- Comprensión del caudillismo militar
- Uso de bibliografía de Historia
```

---

### **TEST 6: Generar Rúbrica con Data Science**

**Acción:**
1. Cambia dropdown a "Ciencia de Datos (Data Science)"
2. Escribe: `Genera una rúbrica para evaluar la unidad 1`
3. Envía

**Resultado esperado:**
```
Rúbrica para evaluar Unidad 1: Fundamentos de Data Science
Con criterios relacionados a:
- Dominio de Python (NumPy, Pandas)
- Análisis Exploratorio de Datos (EDA)
- Visualización con Matplotlib/Seaborn
```

---

### **TEST 7: Crear Examen con Data Science**

**Acción:**
1. Con "Data Science" seleccionado
2. Escribe: `Crea un examen sobre la unidad 2 con 5 preguntas`
3. Envía

**Resultado esperado:**
```
Examen sobre Machine Learning Supervisado con preguntas sobre:
- Regresión Lineal
- Decision Trees
- Métricas de evaluación (Precision, Recall, F1)
- Overfitting/Underfitting
- Validación cruzada
```

---

### **TEST 8: Cambiar entre sílabos múltiples veces**

**Acción:**
1. Historia → Pregunta algo
2. Data Science → Pregunta algo
3. Historia → Pregunta algo
4. Data Science → Pregunta algo

**Resultado esperado:**
- Cada cambio limpia el chat
- Las respuestas siempre corresponden al sílabo seleccionado
- No hay mezcla de contextos

---

## 🔍 VERIFICACIÓN EN BACKEND

### **Logs en la consola del backend:**

Cuando cambias de sílabo y haces una pregunta, deberías ver:

```
======================================================================
📨 NUEVA CONSULTA
======================================================================
👤 Usuario: 101
🔑 Sesión: session_1732500000000
📚 Sílabo activo: data_science  ← IMPORTANTE
💬 Mensaje: ¿Cuáles son las unidades del curso?
```

El campo `📚 Sílabo activo` debe cambiar según tu selección.

---

## 🐛 TROUBLESHOOTING

### **Problema: Dropdown no aparece**

**Causa:** Backend no está corriendo o no cargó los sílabos

**Solución:**
1. Verifica que el backend esté en http://localhost:8000
2. Abre http://localhost:8000/syllabi
3. Deberías ver:
```json
{
  "syllabi": [
    {"id": "historia", "name": "Historia del Perú Contemporáneo"},
    {"id": "data_science", "name": "Ciencia de Datos (Data Science)"}
  ],
  "current": "historia",
  "total": 2
}
```

---

### **Problema: Respuestas incorrectas**

**Causa:** El sílabo activo en el backend no coincide con el frontend

**Solución:**
1. Abre DevTools (F12)
2. Ve a Console
3. Busca errores en las llamadas a `/syllabi/switch/{id}`
4. Verifica que el backend responda con `"success": true`

---

### **Problema: Chat no se limpia al cambiar**

**Causa:** Comportamiento esperado si quieres mantener historial

**Solución:**
Si quieres que se limpie automáticamente, ya está implementado en:
```tsx
const handleSyllabusChange = async (syllabusId: string) => {
  await switchSyllabus(syllabusId);
  setCurrentSyllabus(syllabusId);
  setMessages([]);  // ← Limpia mensajes
};
```

---

## 📊 CHECKLIST DE PRUEBAS

- [ ] Dropdown aparece en el header
- [ ] Dropdown muestra 2 opciones
- [ ] Consulta con Historia funciona
- [ ] Cambio a Data Science funciona
- [ ] Consulta con Data Science funciona
- [ ] Rúbrica de Historia es correcta
- [ ] Rúbrica de Data Science es correcta
- [ ] Examen de Data Science es correcto
- [ ] Cambios múltiples funcionan
- [ ] Backend logs muestran sílabo correcto

---

## 🎯 CRITERIOS DE ÉXITO

✅ **Sistema funciona correctamente si:**

1. Dropdown muestra ambos sílabos
2. Respuestas cambian según el sílabo seleccionado
3. No hay mezcla de contextos entre sílabos
4. Backend logs confirman el cambio
5. UI es clara y responsive

---

## 🚀 SIGUIENTE PASO

Una vez que todas las pruebas pasen:

1. **Deployment a Vercel (Frontend)**
2. **Deployment a Railway (Backend)**
3. **Configurar variables de entorno en producción**
4. **Probar en producción**

---

**¿Todas las pruebas pasaron?** ✅
