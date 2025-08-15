class GrafoDual {
    constructor(dirigido = false){
        this.nodos = []; //lista de nodos en orden de insercion
        this.listaAdyacente = {}; // lista de adyacencia, cada uno tiene un array con sus vacinos
        this.matriz = []; //matriz de adyacencia: tabla bidimencional que representa conexiones
        this.dirigido = dirigido; //true = dirigido,  false = no dirigido
    }
    agregarNodo(nodo){
        if(!this.nodos.includes(nodo)){//verifica si el nodo ya existe
            this.nodos.push(nodo);// agrega el nodo a la lista
            this.listaAdyacente[nodo] = [];//inicializa su lista de vecinos vacia
            //para matriz
            this.matriz.forEach(fila => fila.push(0)); //añade una nueva columna (0) a cada fila existente en la matriz
            this.matriz.push(new Array(this.nodos.length).fill(0)); // Añade una nueva fila con ceros, del mismo tamaño que la matriz
        }
    }
    agregarArista(nodo1,nodo2){
        // Busca los índices de los nodos en la lista
        const i = this.nodos.indexOf(nodo1);
        const j = this.nodos.indexOf(nodo2);   

        // Verifica que ambos nodos existan
        if(i !== -1 && j !== -1){
            //actualiza lista
            this.listaAdyacente[nodo1].push(nodo2);
             //actualiza matriz
            this.matriz[i][j] = 1;

            if (!this.dirigido){
            this.listaAdyacente[nodo2].push(nodo1); //si no es dirigido
            this.matriz[j][i] = 1;
            }          
          }
        }
        mostrarLista(){   
        console.log(this.dirigido ? "\n LISTA DE ADYACENCIA DIRIGIDA: ": "\n LISTA DE ADYACENCIA NO DIRIGIDA: ")

        // Recorre cada nodo y muestra sus vecinos
        for (let nodo in this.listaAdyacente){
           console.log(nodo, " -> ", this.listaAdyacente[nodo].join(", ")); 
          }
        }
        mostrarMatriz(){
            console.log(this.dirigido ? "\n MATRIZ DE ADYACENCIA DIRIGIDA" : "\n MATRIZ DE ADYACENCIA NO DIRIGIDA");

            // Imprime la cabecera con los nombres de los nodos
            console.log(" ", this.nodos.join(" "));

            // Recorre cada fila de la matriz y la imprime con su nodo correspondiente
            for (let i = 0; i<this.matriz.length; i++){
                console.log(this.nodos[i]+" "+this.matriz[i].join(" "));
            }
        }
    }
//use
const grafoDirigido = new GrafoDual(true);
["0", "1", "2", "3", "4", "5"].forEach(n => grafoDirigido.agregarNodo(n));

grafoDirigido.agregarArista("0","1");
grafoDirigido.agregarArista("3","1");
grafoDirigido.agregarArista("3","2");
grafoDirigido.agregarArista("3","4");
grafoDirigido.agregarArista("4","2");
grafoDirigido.agregarArista("5","0");

grafoDirigido.mostrarLista();
grafoDirigido.mostrarMatriz();

const grafoNoDirigido = new GrafoDual();
["0", "1", "2", "3", "4", "5", "6"].forEach(n => grafoNoDirigido.agregarNodo(n));

grafoNoDirigido.agregarArista("0","1");
grafoNoDirigido.agregarArista("0","2");
grafoNoDirigido.agregarArista("1","2");
grafoNoDirigido.agregarArista("1","3");
grafoNoDirigido.agregarArista("2","4");
grafoNoDirigido.agregarArista("3","4");
grafoNoDirigido.agregarArista("4","5");
grafoNoDirigido.agregarArista("5","6");

grafoNoDirigido.mostrarLista();
grafoNoDirigido.mostrarMatriz();