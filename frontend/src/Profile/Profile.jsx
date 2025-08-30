function Profile({profile}){
    return(
        <div>
          <table class="table table-borderless">
              <thead>
                <tr>
                  <th scope="col"></th>
                  <th scope="col">Name</th>
                  <th scope="col">Email</th>
                  <th scope="col">Gender</th>
                  <th scope="col">City</th>
                </tr>
              </thead>
              <tbody>
                  {profile.map((item) => (
                  <tr key={item.id}>
                  <td><img style={{ radius: 4 }} src={`http://127.0.0.1:8000${item.pimage}`} alt={item.name} width="45"/></td>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.gender}</td>
                  <td>{item.location}</td>
                  </tr>
                  ))}
              </tbody> 
          </table>   
        </div>
    )
}

export default Profile