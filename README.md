# entregable-17-diciembre

1 El DOM es la representacion que hace el navegador de una pagina html como un arbol de objetos. cada etiqueta del html como el div, p, button, entre mas es un nodo que javascript puede modificar y leer.

se una para:

leer elementos y contenido
cambiar textos atributos y estilos,
crear o eliminar elementos
reaccionar a eventos del usuario 

2 que metodos se usan para capturar datos en el doom


• querySelector('selector'): Selecciona el primer elemento que coincida con un selector CSS (.clase, #id, etiqueta). Devuelve el elemento o null.

• querySelectorAll('selector'): Selecciona todos los elementos que coincidan con el selector CSS. Devuelve una lista (NodeList) que se puede recorrer con .forEach().

• getElementById('id'): Selecciona el elemento único que tenga ese atributo id. Devuelve el elemento o null.

• getElementsByClassName('clase'): Selecciona todos los elementos que tengan esa clase. Devuelve una colección (HTMLCollection).

• getElementsByTagName('etiqueta'): Selecciona todos los elementos de una etiqueta HTML específica (ej. 'p', 'input'). Devuelve una colección (HTMLCollection).

3 como insentar datos con el DOM

• .textContent = 'texto': Inserta o reemplaza todo el texto plano dentro de un elemento (es la forma más segura para texto).

• .innerHTML = '<p>HTML</p>': Inserta o reemplaza contenido interpretando etiquetas HTML dentro del elemento.

• .value = 'valor': Asigna un valor dentro de campos de formulario (<input>, <select>, <textarea>).

• .setAttribute('nombre', 'valor'): Agrega o modifica el valor de un atributo en la etiqueta (como src, href, class o id).

Métodos para crear e insertar nuevos nodos (etiquetas)

• document.createElement('etiqueta'): Crea una nueva etiqueta HTML en memoria (ej. 'div', 'li', 'p') antes de insertarla en la página.

• .appendChild(nodo): Inserta un elemento nuevo como el último hijo dentro de un contenedor padre.

• .append(nodo1, 'texto'): Inserta uno o varios nodos y cadenas de texto al final de un elemento padre.

• .prepend(nodo1, 'texto'): Inserta uno o varios nodos y texto al principio (como primer hijo) de un elemento padre.



