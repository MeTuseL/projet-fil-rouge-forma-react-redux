function NavBar(props) {
    const { title } = props;
    return (
        <nav>
            <span>{title}</span>
        </nav>
    )
}
export default NavBar;