function Nav() {
    return(
      <nav class="navbar navbar-dark bg-primary">
        <a style={{ color: "white", textDecoration: "none",margin: "0 0.5rem"}} href="/" class="navbar-brand">Home</a>
        <form class="form-inline">
          <button type="button" class="btn btn-primary"><a style={{ color: "white", textDecoration: "none" }} href="/list">Posts</a></button>
        </form>
      </nav>
    )
}

export default Nav