# Referencias y fuentes de datos de la Guía del IMC AFY

La herramienta utiliza tablas de referencia de crecimiento de la Organización Mundial de la Salud (OMS):

- **Nacimiento a menos de 60 meses:** WHO Child Growth Standards 2006, indicador BMI-for-age. Datos procedentes del repositorio oficial WHO anthro, archivo `data-raw/growthstandards/bmianthro.txt`.
- **60 a menos de 229 meses:** WHO Growth Reference 2007, indicador BMI-for-age. Datos procedentes del repositorio oficial WHO anthroplus, archivo `data-raw/growthstandards/bfawho2007.txt`.
- **Desde los 20 años:** categorías generales de IMC para adultos de la OMS.

Fuentes oficiales:
- https://github.com/WorldHealthOrganization/anthro
- https://github.com/WorldHealthOrganization/anthroplus
- https://www.who.int/toolkits/child-growth-standards/standards/body-mass-index-for-age-bmi-for-age
- https://www.who.int/tools/growth-reference-data-for-5to19-years/indicators/bmi-for-age

Los archivos TSV contienen parámetros LMS (L, M y S) por sexo y edad. El cálculo infantil aplica la transformación LMS y la extrapolación ajustada de la referencia OMS fuera de ±3 desviaciones estándar. Los datos se sirven desde el propio sitio y se incluyen en la caché de la PWA para permitir su uso posterior sin conexión.

La herramienta es informativa, no constituye un dispositivo médico ni sustituye una valoración profesional. El IMC aislado no diagnostica ni describe por sí solo el estado de salud.
