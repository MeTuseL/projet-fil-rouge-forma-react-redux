import useDocumentTitle from "../../hooks/useDocumentTitle";

function About() {
    useDocumentTitle("Users Manager - A propos"); // Tp jour 3 - Exo 3
    return (
        <>
            {/* Tp jour 3 - exo 1 */}
            <h1 className="title">A propos de Users Manager</h1>
            <p>Cette application permet de gérer une liste d'utilisateurs. Vous pouvez ajouter, supprimer et consulter les détails des utilisateurs.</p>
            <p>Développé par Lily. Nous sommes ravis de vous présenter cette application de gestion des utilisateurs.</p>
        </>
    )
}
export default About;