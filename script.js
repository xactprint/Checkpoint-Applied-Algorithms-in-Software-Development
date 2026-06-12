// Idée générale

// Dijkstra fonctionne en :

// gardant une table des distances minimales connues
// choisissant à chaque étape le node non visité avec la plus petite distance
// mettant à jour ses voisins (relaxation des arêtes)


// Implémentation JavaScript

function dijkstra(graph, start) {
    const distances = {};               // Table des distances minimales
    const visited = new Set();         // Ensemble des nodes visités

    // 1. Initialisation des distances
    for (let vertex in graph) {
        distances[vertex] = Infinity;       // Distance initiale infinie
    }
    distances[start] = 0;

    // 2. Fonction pour trouver le node non visité avec la plus petite distance
    function getMinVertex() {
        let minVertex = null;
        let minDistance = Infinity;            // Distance minimale trouvée

        for (let vertex in distances) {
            if (!visited.has(vertex) && distances[vertex] < minDistance) {              // Si le node n'est pas visité et a une distance plus petite que la minimale actuelle
                minDistance = distances[vertex];                                        // Met à jour la distance minimale et le node correspondant
                minVertex = vertex;                                                     // Met à jour le node avec la distance minimale
            }
        }
        return minVertex;
    }

    // 3. Algorithme principal
    let currentVertex = getMinVertex();                                                 // Commence avec le node de départ

    while (currentVertex !== null) {
        const neighbors = graph[currentVertex];                                         // Récupère les voisins du node actuel  

        for (let neighbor in neighbors) {
            const newDist = distances[currentVertex] + neighbors[neighbor];             // Calcule la nouvelle distance vers le voisin en passant par le node actuel

            if (newDist < distances[neighbor]) {
                distances[neighbor] = newDist;                                          // Si la nouvelle distance est plus petite, met à jour la distance minimale pour ce voisin
            }
        }

        visited.add(currentVertex);
        currentVertex = getMinVertex();                                     // Trouve le prochain node non visité avec la plus petite distance
    }

    return distances;
}


// Exemple d’utilisation

const graph = {
    'A': { 'B': 4, 'C': 2 },
    'B': { 'A': 4, 'C': 5, 'D': 10 },
    'C': { 'A': 2, 'B': 5, 'D': 3 },
    'D': { 'B': 10, 'C': 3 }
};

console.log(dijkstra(graph, 'A'));


// Résultat attendu :

//   A: 0,
//   B: 4,
//   C: 2,
//   D: 5



// Complexité
// Version actuelle : O(V²) (simple mais pas optimisée)
// Version optimisée : O((V + E) log V) avec une priority queue (tas binaire)