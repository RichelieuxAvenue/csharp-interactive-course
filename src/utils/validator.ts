export const checkClassExists = (code: string, className: string): boolean => {
    const regex = new RegExp(`class\\s+${className}`, 'i');
    return regex.test(code);
};

export const checkPropertyExists = (code: string, type: string, name: string): boolean => {
    // Strict check: looks for "type name" followed by ";" or "=" to avoid matching method parameters
    // e.g. matches "int nbEtages;" or "int nbEtages = 0;"
    // but NOT "int nbEtages," (in constructor)
    const propRegex = new RegExp(`${type}\\s+${name}\\s*[;=]`, 'i');
    return propRegex.test(code);
};

export const checkAutoProperty = (code: string, type: string, name: string, access: string = "public", setterAccess: string = ""): boolean => {
    // Matches: public int Etage { get; private set; }
    // access: public/private/protected
    // setterAccess: private/protected (optional)

    const setterPart = setterAccess ? `${setterAccess}\\s+set;` : `set;`;
    // Regex allows for whitespace flexibility
    const regex = new RegExp(`${access}\\s+${type}\\s+${name}\\s*\\{\\s*get;\\s*${setterPart}\\s*\\}`, 'i');
    return regex.test(code);
};

export const checkReadonlyProperty = (code: string, type: string, name: string, access: string = "public"): boolean => {
    // Matches: public int Etage { get; }
    const regex = new RegExp(`${access}\\s+${type}\\s+${name}\\s*\\{\\s*get;\\s*\\}`, 'i');
    return regex.test(code);
};

export const checkPrivateField = (code: string, type: string, name: string): boolean => {
    // Matches: private int _etage;
    const regex = new RegExp(`private\\s+${type}\\s+${name}\\s*;`, 'i');
    return regex.test(code);
};

export const checkMethodExists = (code: string, name: string): boolean => {
    const methodRegex = new RegExp(`${name}\\s*\\(`, 'i');
    return methodRegex.test(code);
};

export const removeComments = (code: string): string => {
    return code
        .replace(/\/\*[\s\S]*?\*\//g, '') // Remove multi-line comments
        .replace(/\/\/.*$/gm, '');       // Remove single-line comments
};

export const checkInheritance = (code: string, derivedClass: string, baseClass: string): boolean => {
    // Matches: class Employe : Personne
    // or public class Employe : Personne
    const regex = new RegExp(`class\\s+${derivedClass}\\s*:\\s*${baseClass}`, 'i');
    return regex.test(code);
};

export interface ValidationMarker {
    startLineNumber: number;
    startColumn: number;
    endLineNumber: number;
    endColumn: number;
    message: string;
    severity: number; // 8 = Error, 4 = Warning, 2 = Info, 1 = Hint
    code?: string;
}

export const analyzeCode = (code: string): ValidationMarker[] => {
    const markers: ValidationMarker[] = [];
    const lines = code.split('\n');

    lines.forEach((line, index) => {
        let trimmed = line.trim();
        const lineNumber = index + 1;

        if (!trimmed) return;
        // Remove inline comments for syntax checking
        const commentIndex = trimmed.indexOf('//');
        if (commentIndex !== -1) {
            // If the line starts with //, it's a full comment, so we skip it (handled by logic below or explicitly here)
            if (commentIndex === 0) return;
            // Otherwise, keep only the code part
            trimmed = trimmed.substring(0, commentIndex).trim();
        }

        if (!trimmed) return;
        // if (trimmed.startsWith('//')) return; // Redundant now
        if (trimmed.startsWith('using ')) return; // using statements usually have ; but let's skip for now or check them too

        // Skip lines ending with block characters or common non-semicolon endings
        if (trimmed.endsWith('{') || trimmed.endsWith('}') || trimmed.endsWith(':')) return;

        // Skip control flow keywords that don't need semicolons immediately (if, else, while, for, foreach)
        // Note: do-while needs semicolon, but simple while loop doesn't.
        if (trimmed.startsWith('if') || trimmed.startsWith('else') || trimmed.startsWith('while') || trimmed.startsWith('for') || trimmed.startsWith('foreach') || trimmed.startsWith('public class') || trimmed.startsWith('class') || trimmed.startsWith('public void') || trimmed.startsWith('void') || trimmed.startsWith('public ' + trimmed.split(' ')[1] + '(')) {
            // This is a heuristic. "public Type Name(" is a constructor or method.
            return;
        }

        // Check for missing semicolon
        if (!trimmed.endsWith(';')) {
            // Heuristic: It looks like a statement (assignment, declaration, method call)
            // e.g. "int x = 5" or "Console.WriteLine()" or "public string nom"

            // Exclude method declarations that might have been missed above (e.g. spanning multiple lines? We assume single line for now)
            // If it looks like a property declaration: "public string nom" -> needs ;
            // If it looks like a method call: "Console.WriteLine(...)" -> needs ;

            markers.push({
                startLineNumber: lineNumber,
                startColumn: line.length + 1, // Point to the end of the line
                endLineNumber: lineNumber,
                endColumn: line.length + 1,
                message: "Erreur de syntaxe : ';' attendu",
                severity: 8, // Error
                code: "missing_semicolon"
            });
        }
    });

    return markers;
};
