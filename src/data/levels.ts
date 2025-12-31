import type { Level } from '../types';
import { checkClassExists, checkMethodExists, analyzeCode, checkAutoProperty, checkPrivateField, removeComments, checkInheritance } from '../utils/validator';

export const levels: Level[] = [
    {
        id: 1,
        title: "🏗️ Mission 1 : La Fondation (Classe & Privé)",
        description: `
## 🎓 Concept : Les Données Cachées (Encapsulation)
En programmation orientée objet, une **Classe** est un plan de construction. La première étape est de définir ce que l'objet **sait** (ses données).

### ❓ La Grande Question : Pourquoi "Privé" ?
Tu pourrais être tenté de mettre tes variables en \`public\` pour y accéder facilement. **C'est une erreur classique de débutant.**
Si tout est public, n'importe qui peut écrire \`solde = 1000000;\`. C'est le chaos !
En mettant la donnée en \`private\`, **seul l'objet lui-même** a le droit de la toucher.

### 🔐 Exemple : Le Coffre-Fort
\`\`\`csharp
public class CoffreFort {
    // ❌ MAUVAIS : Public
    public double ArgentEnVrac; 

    // ✅ BON : Privé (Sécurisé)
    private double _argentSecurise;
}
\`\`\`

### 🛠️ Ta Tâche : L'Ascenseur
1.  Crée la classe \`Ascenseur\`.
2.  Ajoute un champ **privé** de type entier (\`int\`) nommé \`_etageActuel\`.
    `,
        initialCode: `// 1. Crée la classe Ascenseur
public class Ascenseur {
    // 2. Ajoute le champ privé _etageActuel
    
}`,
        hints: [
            "💡 'public class Ascenseur { ... }'",
            "💡 'private int _etageActuel;'"
        ],
        validate: (code: string) => {
            const clean = removeComments(code);
            const output: string[] = ["🔍 Analyse de la fondation..."];
            const syntaxErrors = analyzeCode(code).filter(m => m.severity === 8);
            if (syntaxErrors.length > 0) return { success: false, message: `❌ Erreur de syntaxe : ${syntaxErrors[0].message}`, output };

            if (!checkClassExists(clean, "Ascenseur")) return { success: false, message: "❌ Classe 'Ascenseur' introuvable.", output };

            if (!checkPrivateField(clean, "int", "_etageActuel")) {
                return {
                    success: false,
                    message: "⚠️ Champ privé manquant ou incorrect ! Utilise 'private int _etageActuel;'",
                    output: [...output, "Error: Private field missing."]
                };
            }

            output.push("✅ Données sécurisées (Privé).");
            return { success: true, message: "🧱 Fondation posée ! L'étage est sécurisé.", output };
        }
    },
    {
        id: 2,
        title: "🐣 Mission 2 : L'Initialisation (Constructeur)",
        description: `
## 🎓 Concept : La Naissance de l'Objet
Quand tu fais \`new Ascenseur()\`, l'ordinateur réserve de la mémoire. Mais que valent les données à cet instant ?
Le **Constructeur** est la méthode qui s'exécute automatiquement **dès la création** pour mettre l'objet dans un **état valide**.

### 🔐 Exemple : Le Coffre-Fort
Quand on achète un coffre, il est vide (0€).

\`\`\`csharp
public class CoffreFort {
    private double _argent;

    // Constructeur (Même nom que la classe)
    public CoffreFort() {
        _argent = 0; 
    }
}
\`\`\`

### 🛠️ Ta Tâche : L'Ascenseur
1.  Dans ta classe, ajoute le constructeur : \`public Ascenseur() { ... }\`.
2.  Dedans, force la valeur de \`_etageActuel\` à 0.
    `,
        initialCode: `public class Ascenseur {
    private int _etageActuel;

    // Ajoute le constructeur ici :
    
}`,
        hints: [
            "💡 'public Ascenseur() { ... }'",
            "💡 '_etageActuel = 0;'"
        ],
        validate: (code: string) => {
            const clean = removeComments(code);
            const output: string[] = ["🔍 Vérification du démarrage..."];
            const syntaxErrors = analyzeCode(code).filter(m => m.severity === 8);
            if (syntaxErrors.length > 0) return { success: false, message: `❌ Erreur de syntaxe : ${syntaxErrors[0].message}`, output };

            if (!clean.includes("public Ascenseur()")) return { success: false, message: "⚠️ Constructeur manquant. Il doit s'appeler 'public Ascenseur()'.", output };
            if (!clean.includes("_etageActuel = 0")) return { success: false, message: "⚠️ N'oublie pas d'initialiser '_etageActuel = 0' dans le constructeur.", output };

            output.push("✅ Initialisation correcte.");
            return { success: true, message: "🐣 L'ascenseur est prêt à démarrer (au zéro) !", output };
        }
    },
    {
        id: 3,
        title: "🛡️ Mission 3 : L'Exposition (Propriété)",
        description: `
## 🎓 Concept : Montrer sans Donner (Propriétés)
Nous avons un dilemme : pour voir l'étage sur l'écran, il doit être public. Mais si on le met public, n'importe qui peut le changer !
La solution C# : **La Propriété**.
Elle sépare le droit de **LIRE** (\`get\`) du droit d'**ÉCRIRE** (\`set\`).

*   ✅ **Propriété** (\`public int Etage { get; private set; }\`) :
    *   **get (public)** : "Tout le monde voit l'étage (l'écran, l'utilisateur)."
    *   **set (private)** : "Seul l'ascenseur peut changer l'étage (le moteur interne)."

### ❓ Pourquoi "private set" ?
Si le \`set\` était public, n'importe qui pourrait écrire \`ascenseur.Etage = 1000;\` et téléporter l'ascenseur. En le mettant \`private\`, on force le passage par des méthodes (comme \`AllerA\`) qui vérifieront si le mouvement est possible. C'est de la sécurité.

### 🔐 Exemple : Le Coffre-Fort
\`\`\`csharp
public class CoffreFort {
    // Tout le monde peut voir le solde sur l'écran LCD...
    public double Solde { get; private set; }

    // ...mais personne ne peut changer le solde directement avec un clavier !
    // Seules les méthodes internes (Deposer, Retirer) ont accès au "set".
    public CoffreFort() {
        Solde = 0; 
    }
}
\`\`\`

### 🛠️ Ta Tâche : L'Ascenseur
Modernisons notre code.
1.  Supprime ton champ \`_etageActuel\`.
2.  Remplace-le par une propriété \`public int Etage { get; private set; }\`.
3.  Mets à jour le constructeur pour utiliser \`Etage\`.
    `,
        initialCode: `public class Ascenseur {
    // Remplace _etageActuel par la Propriété 'Etage'
    private int _etageActuel; 

    public Ascenseur() {
        _etageActuel = 0; // Mets à jour ici aussi
    }
}`,
        hints: [
            "💡 'public int Etage { get; private set; }'",
            "💡 Supprime 'private int _etageActuel;'",
            "💡 Remplace '_etageActuel' par 'Etage'"
        ],
        validate: (code: string) => {
            const clean = removeComments(code);
            const output: string[] = ["🔍 Vérification des accès..."];
            const syntaxErrors = analyzeCode(code).filter(m => m.severity === 8);
            if (syntaxErrors.length > 0) return { success: false, message: `❌ Erreur de syntaxe : ${syntaxErrors[0].message}`, output };

            if (!checkAutoProperty(clean, "int", "Etage", "public", "private")) {
                if (clean.includes("_etageActuel")) return { success: false, message: "⚠️ Tu utilises encore l'ancien champ '_etageActuel'. Remplace-le par la propriété 'Etage'.", output };
                return { success: false, message: "⚠️ Propriété incorrecte. Utilise 'public int Etage { get; private set; }'", output };
            }
            if (clean.includes("_etageActuel")) return { success: false, message: "⚠️ N'oublie pas de supprimer l'ancien champ '_etageActuel' !", output };

            output.push("✅ Encapsulation réussie.");
            return { success: true, message: "🛡️ Sécurisé et Accessible ! On peut voir l'étage.", output };
        }
    },
    {
        id: 4,
        title: "⚙️ Mission 4 : L'Action (Méthodes)",
        description: `
## 🎓 Concept : Comportement vs Données
Jusqu'à présent, notre ascenseur était passif. En POO, un objet doit **agir**.

### ❓ Pourquoi des Méthodes ?
Au lieu de modifier les données directement (\`Etage = 5;\`), on crée une action (\`AllerA(5)\`).
Cela permet de :
1.  **Vérifier** : Est-ce que j'ai le droit d'y aller ?
2.  **Protéger** : Empêcher les valeurs absurdes.
3.  **Encapsuler** : L'utilisateur n'a pas besoin de savoir *comment* ça marche, juste qu'il doit appeler \`AllerA\`.

### 🔐 Exemple : Le Coffre-Fort
On n'ajoute pas de l'argent par magie avec \`Solde = 100\`. On fait un **Dépôt**.

\`\`\`csharp
public void Deposer(double montant) {
    if (montant > 0) Solde += montant; // On vérifie !
}
\`\`\`

### 🛠️ Ta Tâche : L'Ascenseur
1.  Dans \`Ascenseur\`, ajoute la méthode \`public void AllerA(int cible)\`.
2.  Pour l'instant, fais juste \`Etage = cible;\`.
    `,
        initialCode: `public class Ascenseur {
    public int Etage { get; private set; }
    public Ascenseur() { Etage = 0; }

    // Ajoute la méthode AllerA ici :
    
}`,
        hints: [
            "💡 'public void AllerA(int cible)'",
            "💡 'Etage = cible;'"
        ],
        validate: (code: string) => {
            const clean = removeComments(code);
            const output: string[] = ["⚙️ Test du moteur..."];
            const syntaxErrors = analyzeCode(code).filter(m => m.severity === 8);
            if (syntaxErrors.length > 0) return { success: false, message: `❌ Erreur de syntaxe : ${syntaxErrors[0].message}`, output };

            if (!checkMethodExists(clean, "AllerA")) return { success: false, message: "⚠️ Méthode 'AllerA' manquante.", output };
            if (!clean.includes("Etage = cible") && !clean.includes("Etage =")) return { success: false, message: "⚠️ L'ascenseur ne change pas d'étage.", output };

            output.push("✅ Moteur fonctionnel.");
            return { success: true, message: "🚀 Ça bouge ! L'ascenseur répond aux commandes.", output };
        }
    },
    {
        id: 5,
        title: "👮 Mission 5 : La Validation (Programmation Défensive)",
        description: `
## 🎓 Concept : La Programmation Défensive
Un bon développeur est paranoïaque. Il ne fait **jamais confiance** à l'utilisateur.

### ❓ Où valider ?
La validation doit être **dans l'objet**. C'est le gardien de ses propres données.
Si on valide dans la méthode \`AllerA\`, il est impossible de casser l'ascenseur, même si le code externe est mal écrit.

### 🔐 Exemple : La Vitesse
\`Voiture.Accelerer(9000)\` ? Impossible, le moteur bloque.

\`\`\`csharp
public void Accelerer(int kmh) {
    if (kmh < 200) Vitesse = kmh; 
}
\`\`\`

### 🛠️ Ta Tâche : L'Ascenseur
Sécurise la méthode \`AllerA\`.
Notre immeuble a 10 étages (0 à 10).
1.  Ajoute un \`if\` : Si la cible est entre 0 et 10.
2.  Ne change l'étage QUE si c'est vrai.
    `,
        initialCode: `public class Ascenseur {
    public int Etage { get; private set; }
    public Ascenseur() { Etage = 0; }

    public void AllerA(int cible) {
        // Ajoute le IF de sécurité
        Etage = cible;
    }
}`,
        hints: [
            "💡 'if (cible >= 0 && cible <= 10)'"
        ],
        validate: (code: string) => {
            const clean = removeComments(code);
            const output: string[] = ["👮 Contrôle de sécurité..."];
            const syntaxErrors = analyzeCode(code).filter(m => m.severity === 8);
            if (syntaxErrors.length > 0) return { success: false, message: `❌ Erreur de syntaxe : ${syntaxErrors[0].message}`, output };

            if (!clean.includes("if")) return { success: false, message: "⚠️ Il faut un 'if'.", output };
            if (!clean.includes(">= 0") || !clean.includes("<= 10")) return { success: false, message: "⚠️ Vérifie les bornes (0 et 10).", output };

            output.push("✅ Sécurité validée.");
            return { success: true, message: "👮 Sécurisé !", output };
        }
    },
    {
        id: 6,
        title: "📦 Mission 6 : La Composition (A-Un)",
        description: `
## 🎓 Concept : Assembler (Relation A-Un)
Un Bâtiment **A Un** Ascenseur. C'est de la **Composition**.
Le Bâtiment sert de conteneur principal. Il initialise ses composants (l'ascenseur) à sa propre création.

### 🔐 Exemple : Le Corps Humain
Un Corps **A Un** Cœur. Le Cœur est créé en même temps que le Corps.

\`\`\`csharp
public class Corps {
    public Coeur MonCoeur { get; private set; }
    public Corps() {
        MonCoeur = new Coeur(); // Création automatique
    }
}
\`\`\`

### 🛠️ Ta Tâche : Le Bâtiment
1.  Crée la classe \`Batiment\`.
2.  Ajoute la propriété \`AscenseurPrincipal\`.
3.  Initialise-le dans le constructeur avec \`new Ascenseur()\`.
    `,
        initialCode: `// Ascenseur est caché mais existe
public class Batiment {
    // 1. Propriété AscenseurPrincipal
    
    // 2. Constructeur
    
}`,
        hints: [
            "💡 'public Ascenseur AscenseurPrincipal { get; private set; }'",
            "💡 'AscenseurPrincipal = new Ascenseur();'"
        ],
        validate: (code: string) => {
            const output: string[] = ["📦 Inspection..."];
            const clean = removeComments(code);
            const syntaxErrors = analyzeCode(code).filter(m => m.severity === 8);
            if (syntaxErrors.length > 0) return { success: false, message: `❌ Erreur de syntaxe : ${syntaxErrors[0].message}`, output };

            if (!checkClassExists(clean, "Batiment")) return { success: false, message: "❌ Classe 'Batiment' manquante.", output };
            if (!checkAutoProperty(clean, "Ascenseur", "AscenseurPrincipal", "public", "private")) return { success: false, message: "⚠️ Propriété 'AscenseurPrincipal' manquante.", output };
            if (!clean.includes("new Ascenseur()")) return { success: false, message: "⚠️ Initialise avec 'new Ascenseur()'.", output };

            output.push("✅ Bâtiment construit.");
            return { success: true, message: "🏙️ Bâtiment prêt !", output };
        }
    },
    {
        id: 7,
        title: "�️ Mission 7 : Les Listes (Respect de la Consigne)",
        description: `
## 🎓 Concept : Les Collections Dynamiques
Pour réussir l'examen, la consigne est stricte : l'ascenseur doit gérer **deux listes distinctes**.

### 📄 Extrait de la Consigne (Examen)
> "Deux listes sont gérées pour l'ascenseur :
> *   La liste \`Occupants\` : des personnes dans l'ascenseur.
> *   La liste \`EnAttente\` : des personnes qui l'attendent."

### 💡 Astuce de Syntaxe : Ajouter à une liste
En C#, les méthodes commencent souvent par une **Majuscule**.
*   Pour ajouter : \`MaListe.Add(objet);\`. (Attention : pas \`add\`).
*   Example : \`EnAttente.Add(p);\`.

### 🛠️ Ta Tâche : Préparer l'Ascenseur
C'est la structure de données fondamentale de notre examen.

1.  Ajoute \`Occupants\` (List<Personne>).
2.  Ajoute \`EnAttente\` (List<Personne>).
3.  Initialise-les dans le constructeur.
4.  Crée la méthode \`Appeler(Personne p)\`. Elle doit ajouter la personne dans \`EnAttente\`.

\`\`\`csharp
public class Ascenseur {
    // Les listes demandées par l'examen :
    public List<Personne> Occupants { get; private set; }
    public List<Personne> EnAttente { get; private set; }

    public Ascenseur() {
        Occupants = new List<Personne>();
        // ... (Fais l'autre)
    }

    public void Appeler(Personne p) {
        // Ajoute p à EnAttente (Utilise .Add)
    }
}
\`\`\`
    `,
        initialCode: `public class Ascenseur {
    // 1. Déclare les listes Occupants et EnAttente
    

    public Ascenseur() {
        // 2. Initialise les listes (new List...)
        
    }

    // 3. Méthode Appeler
    
}`,
        hints: [
            "💡 'public List<Personne> Occupants { get; private set; }'",
            "💡 'EnAttente.Add(p);' (Attention à la majuscule !)"
        ],
        validate: (code: string) => {
            const clean = removeComments(code);
            const output: string[] = ["📚 Vérification des consignes..."];
            const syntaxErrors = analyzeCode(code).filter(m => m.severity === 8);
            if (syntaxErrors.length > 0) return { success: false, message: `❌ Erreur de syntaxe : ${syntaxErrors[0].message}`, output };

            if (!checkAutoProperty(clean, "List<Personne>", "Occupants", "public", "private"))
                return { success: false, message: "⚠️ Il manque la liste 'Occupants'.", output };
            if (!checkAutoProperty(clean, "List<Personne>", "EnAttente", "public", "private"))
                return { success: false, message: "⚠️ Il manque la liste 'EnAttente'.", output };

            if (!checkMethodExists(clean, "Appeler")) return { success: false, message: "⚠️ Méthode 'Appeler' manquante.", output };

            // Check specifically for common case error
            if (clean.includes(".add(")) return { success: false, message: "⚠️ Attention : C# est sensible à la casse. Utilise '.Add(...)' avec une majuscule.", output };

            // Regex for flexible whitespace check: EnAttente . Add ( p )
            const addRegex = /EnAttente\s*\.\s*Add\s*\(\s*p\s*\)/;
            if (!addRegex.test(clean)) return { success: false, message: "⚠️ La méthode Appeler doit ajouter à EnAttente (exemple: 'EnAttente.Add(p);').", output };

            output.push("✅ Listes conformes.");
            return { success: true, message: "📋 Parfait ! Les structures de l'examen sont en place.", output };
        }
    },
    {
        id: 8,
        title: "🔄 Mission 8 : Embarquement (Consigne 'Embarquer')",
        description: `
## 🎓 Concept : Algorithme d'Embarquement
Selon la **Consigne 3** de l'examen, la méthode \`Embarquer\` a une logique précise.

### 📄 Extrait de la Consigne
> "La méthode Embarquer fait entrer dans l'ascenseur toutes les personnes En Attente qui sont à l'étage courant de l'ascenseur."
> "La méthode Debarquer fait sortir de l'ascenseur toutes les personnes dont l'étage de destination est l'étage courant."

### ❓ Problème de Modification
Attention ! On ne peut pas retirer un élément d'une liste *pendant* qu'on la parcourt avec \`foreach\`. Ça plante.
**Astuce** : Utilise \`EnAttente.ToList()\` dans le foreach pour travailler sur une copie.

### 🛠️ Ta Tâche : Implémenter la Logique
1.  **Embarquer** :
    *   Parcours \`EnAttente\`.
    *   Si \`p.EtageActuel == this.Etage\`, alors :
    *   Ajoute à \`Occupants\`.
    *   Retire de \`EnAttente\`.
    *   Mets \`p.DansAscenseur = true\` (Important pour l'état de la Personne).
2.  **Debarquer** :
    *   Parcours \`Occupants\`.
    *   Si \`p.EtageDesire == this.Etage\`, retire de \`Occupants\` et mets \`p.DansAscenseur = false\`.

\`\`\`csharp
public void Embarquer() {
    foreach (Personne p in EnAttente.ToList()) {
        if (p.EtageActuel == Etage) {
            Occupants.Add(p);
            EnAttente.Remove(p);
            p.DansAscenseur = true;
        }
    }
}
\`\`\`
    `,
        initialCode: `public class Ascenseur {
    public int Etage { get; private set; }
    public List<Personne> Occupants { get; private set; }
    public List<Personne> EnAttente { get; private set; }
    
    // ... Constructeur et Appeler ...

    public void Embarquer() {
        // Applique la logique de la consigne
    }

    public void Debarquer() {
        // Applique la logique de la consigne
    }
}`,
        hints: [
            "💡 'foreach (Personne p in EnAttente.ToList())'",
            "💡 'if (p.EtageActuel == Etage)'",
            "💡 'Occupants.Add(p);'",
            "💡 'p.DansAscenseur = true;'"
        ],
        validate: (code: string) => {
            const clean = removeComments(code);
            const output: string[] = ["🔄 Vérification des flux..."];
            const syntaxErrors = analyzeCode(code).filter(m => m.severity === 8);
            if (syntaxErrors.length > 0) return { success: false, message: `❌ Erreur de syntaxe : ${syntaxErrors[0].message}`, output };

            if (!checkMethodExists(clean, "Embarquer")) return { success: false, message: "⚠️ Méthode 'Embarquer' manquante.", output };
            if (!checkMethodExists(clean, "Debarquer")) return { success: false, message: "⚠️ Méthode 'Debarquer' manquante.", output };

            if (!clean.includes("foreach")) return { success: false, message: "⚠️ Utilise 'foreach' pour parcourir les listes.", output };

            // Regex validation for flexibility
            const addRegex = /Occupants\s*\.\s*Add\s*\(\s*p\s*\)/;
            const removeRegex = /EnAttente\s*\.\s*Remove\s*\(\s*p\s*\)/;

            if (!addRegex.test(clean)) return { success: false, message: "⚠️ Embarquer : Ajoute aux Occupants (Occupants.Add(p)).", output };
            if (!removeRegex.test(clean)) return { success: false, message: "⚠️ Embarquer : Retire de EnAttente (EnAttente.Remove(p)).", output };

            output.push("✅ Logique approuvée.");
            return { success: true, message: "🚪 Les passagers montent et descendent selon le règlement.", output };
        }
    },
    {
        id: 9,
        title: "🧠 Mission 9 : Le Mouvement (Consigne 'Deplacer')",
        description: `
## 🎓 Concept : Automate à États
L'examen décrit un comportement de "navette" (Ping-Pong). L'ascenseur monte jusqu'en haut, puis redescend jusqu'en bas.

### 📄 Extrait de la Consigne
> "L'ascenseur possède un sens de déplacement (Montée ou Descente)."
> "Arrivé aux extrémités (0 ou Max), il inverse son sens."
> "À chaque étage, il fait Debarquer puis Embarquer."

### 🛠️ Ta Tâche : Deplacer()
Tu dois traduire ce texte en code C#.

1.  Ajoute la propriété \`Sens\` (string "MONTEE"/"DESCENTE" ou bool).
2.  Dans \`Deplacer\`:
    *   Si Etage == 0 -> Sens devient Montée. (Etage Max est supposé 10 ici).
    *   Incrémente ou décrémente l'étage selon le sens.
    *   **Appelle Debarquer() PUIS Embarquer()**. (L'ordre est important !).

\`\`\`csharp
public class Ascenseur {
    public int Etage { get; private set; }
    public string Sens { get; private set; } // "MONTEE" ou "DESCENTE"
    
    // ...

    public void Deplacer() {
        // 1. Gestion des bornes
        if (Etage == 0) Sens = "MONTEE";
        // if (Etage == 10) Sens = "DESCENTE";

        // 2. Mouvement effectif
        if (Sens == "MONTEE") Etage++;
        else Etage--;

        // 3. Actions d'étage
        Debarquer();
        Embarquer();
    }
}
\`\`\`
    `,
        initialCode: `public class Ascenseur {
    public int Etage { get; private set; }
    public string Sens { get; private set; } // "MONTEE" ou "DESCENTE"
    
    // ...

    public void Deplacer() {
        // 1. Vérifie les bornes (0 et 10) et change le Sens
        
        // 2. Modifie l'étage (+1 ou -1)
        
        // 3. Gère les passagers (Debarquer/Embarquer)
        
    }
}`,
        hints: [
            "💡 'if (Etage == 0) Sens = \"MONTEE\";'",
            "💡 'if (Sens == \"MONTEE\") Etage++; else Etage--;'",
            "💡 'Debarquer(); Embarquer();'"
        ],
        validate: (code: string) => {
            const clean = removeComments(code);
            const output: string[] = ["🧠 Vérification de l'algorithme..."];
            const syntaxErrors = analyzeCode(code).filter(m => m.severity === 8);
            if (syntaxErrors.length > 0) return { success: false, message: `❌ Erreur de syntaxe : ${syntaxErrors[0].message}`, output };

            if (!checkMethodExists(clean, "Deplacer")) return { success: false, message: "⚠️ Méthode 'Deplacer' manquante.", output };

            // Validating movement increment/decrement with Regex
            if (!/Etage\s*(\+\+|--|\+=|-=)/.test(clean)) return { success: false, message: "⚠️ L'ascenseur doit modifier 'Etage' (Etage++ ou Etage--).", output };

            // Checking logic order
            const debarquerMatch = clean.match(/Debarquer\s*\(\s*\)/);
            const embarquerMatch = clean.match(/Embarquer\s*\(\s*\)/);

            if (!debarquerMatch || !embarquerMatch) return { success: false, message: "⚠️ N'oublie pas d'appeler Debarquer() et Embarquer() à chaque étage.", output };

            if (debarquerMatch.index! > embarquerMatch.index!) output.push("⚠️ Conseil : Souvent on débarque avant d'embarquer pour faire de la place.");

            output.push("✅ Mouvement validé.");
            return { success: true, message: "🧠 L'ascenseur respecte le protocole de l'examen.", output };
        }
    },
    {
        id: 10,
        title: "🧬 Mission 10 : L'Héritage (Spécialisation)",
        description: `
## 🎓 Concept : Ne pas se Répéter (Héritage)
Imagine qu'on veuille créer un \`Employe\`. Un employé **EST UNE** personne, n'est-ce pas ?
Au lieu de recopier tout le code de \`Personne\` (Nom, Etage, etc.), on va dire à l'ordinateur :
"Un Employé est une Personne, mais avec des trucs en plus."

C'est l'**Héritage**.

### 🛠️ Ta Tâche : L'Employé
Crée une classe \`Employe\` qui hérite de \`Personne\`.
Elle doit avoir :
1.  Un attribut \`Tache\` (string).
2.  Une méthode \`SetTache(string t)\`.
3.  Une surcharge de \`ToString\` pour afficher la tâche.

\`\`\`csharp
// " : Personne" signifie "Hérite de Personne"
public class Employe : Personne {
    public string Tache { get; private set; }

    // Le constructeur doit appeler celui de Personne ("base")
    public Employe(string nom, Batiment b) : base(nom, b) {
        Tache = "Aucune";
    }

    public void SetTache(string t) {
        Tache = t;
    }

    // "override" permet de remplacer le comportement de Personne
    public override string ToString() {
        return base.ToString() + ", travaille sur : " + Tache;
    }
}
\`\`\`
    `,
        initialCode: `// Crée ta classe Employe ici :
public class Employe : Personne {
    // 1. Attribut Tache
    
    // 2. Constructeur (Appelle base)
    public Employe(string nom, Batiment b) : base(nom, b) {
        
    }

    // 3. SetTache
    

    // 4. ToString
    
}`,
        hints: [
            "💡 'public class Employe : Personne'",
            "💡 'public void SetTache(string t)'",
            "💡 'public override string ToString()'"
        ],
        validate: (code: string) => {
            const clean = removeComments(code);
            const output: string[] = ["🧬 Analyse ADN..."];

            if (!checkInheritance(clean, "Employe", "Personne")) return { success: false, message: "⚠️ La classe 'Employe' doit hériter de 'Personne' (class Employe : Personne).", output };
            if (!checkAutoProperty(clean, "string", "Tache", "public", "private")) return { success: false, message: "⚠️ Propriété 'Tache' manquante.", output };
            if (!checkMethodExists(clean, "SetTache")) return { success: false, message: "⚠️ Méthode 'SetTache' manquante.", output };
            if (!clean.includes("override string ToString")) return { success: false, message: "⚠️ Tu dois redéfinir ToString (override).", output };

            output.push("✅ Mutation réussie.");
            return { success: true, message: "🧬 L'Employé est né ! Il est comme une Personne, mais en mieux.", output };
        }
    },
    {
        id: 11,
        title: "🏆 Mission 11 : Le Scénario Final",
        description: `
## 🎬 Action !
Tout est prêt. Les acteurs sont en place.
Il est temps de jouer le scénario de l'examen.

### 🎭 Le Scénario
1.  Crée un \`Batiment\` nommé "Einstein" de 5 étages.
2.  Crée un \`Employe\` nommé "Daniel", au rez-de-chaussée (0).
3.  Daniel a pour tâche : "Teste l'alarme".
4.  Daniel veut aller à l'étage **1**.
5.  Fais bouger l'ascenseur **3 fois** (\`Deplacer\`).
6.  Affiche l'état de l'ascenseur et de Daniel à chaque étape.

\`\`\`csharp
static void Main() {
    Batiment tour = new Batiment("Einstein", 1, 5);
    Employe daniel = new Employe("Daniel", tour);
    
    daniel.SetTache("Teste l'alarme");
    daniel.ChangerEtage(1); // Il appelle l'ascenseur

    // Simulation de 3 tours
    for (int i = 0; i < 3; i++) {
        tour.AscenseurPrincipal.Deplacer();
        Console.WriteLine(tour.AscenseurPrincipal.ToString());
        Console.WriteLine(daniel.ToString());
    }
}
\`\`\`
    `,
        initialCode: `static void Main() {
    // 1. Création (Batiment, Employe)
    

    // 2. Comportement (Tache, demande d'étage)
    

    // 3. Simulation (Boucle de 3 déplacements)
    
}`,
        hints: [
            "💡 'new Batiment(\"Einstein\", ...)'",
            "💡 'new Employe(\"Daniel\", ...)'",
            "💡 'daniel.ChangerEtage(1);'",
            "💡 'tour.AscenseurPrincipal.Deplacer();'"
        ],
        validate: (code: string) => {
            const clean = removeComments(code);
            const output: string[] = ["🎬 Silence sur le plateau..."];

            if (!clean.includes("new Batiment")) return { success: false, message: "⚠️ Crée le bâtiment Einstein.", output };
            if (!clean.includes("new Employe")) return { success: false, message: "⚠️ Crée l'employé Daniel.", output };
            if (!clean.includes(".SetTache")) return { success: false, message: "⚠️ Donne une tâche à Daniel.", output };
            if (!clean.includes(".Deplacer()")) return { success: false, message: "⚠️ L'ascenseur doit se déplacer.", output };
            if (!clean.includes("for") && !clean.includes("while")) return { success: false, message: "⚠️ Utilise une boucle pour les 3 tours.", output };

            output.push("✅ Scénario joué à la perfection.");
            return { success: true, message: "🏆 BRAVO ! Tu as réussi l'examen Haut la Main ! 🎓", output };
        }
    }
];
