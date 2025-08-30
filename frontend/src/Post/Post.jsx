import { useState} from 'react'

function Post({}){
    const [name,setName] = useState()
    const [email,setEmail] = useState()
    const [dob,setDob] = useState()
    const [gender,setGender] = useState()
    const [location,setLocation] = useState()
    const [pimage,setPimage] = useState()

    const addProfile = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("dob", dob);
    formData.append("gender", gender);
    formData.append("location", location);
    formData.append("pimage", pimage);  // 👈 this must be the actual file

    try {
      const response = await fetch("http://127.0.0.1:8000/api/resume/", {
        method: "POST",
        body: formData,  // 👈 no JSON.stringify, no headers
      });
      const data = await response.json()
      console.log(data)
      } catch (err) {
       console.err(err);
      }
    }
    return(
      <form onSubmit={addProfile}>
        <div className=".left-title py-3">
          <h2>Create A Profile</h2>
        </div>
       <div class="row">
        <div class="mb-3 col">
          <input onChange={(e) => setName(e.target.value)} type="text" class="form-control" placeholder="Name"/>
        </div>
        <div class="mb-3 col">
          <input type="text" onChange={(e) => setEmail(e.target.value)} class="form-control" placeholder="Email"/>
        </div>
      </div>  
      <div className='row'>
        <div className="mb-3 col">
          <input onChange={(e) => setDob(e.target.value)} type="date" class="form-control" placeholder="Date Of Birth"/>
        </div>
        <div class="mb-3 col">
          <input onChange={(e) => setGender(e.target.value)} type="text" class="form-control" placeholder="Gender"/>
        </div>
      </div>  
      <div className='row'>
        <div class="mb-3 col">
          <input onChange={(e) => setLocation(e.target.value)} type="text" class="form-control" placeholder="Location"/>
        </div>
      </div>
      <div class="mb-3 form-group">
        <label for="exampleFormControlFile1">Uploade Image</label>
        <input onChange={(e) => setPimage(e.target.files[0])} type="file" class="form-control-file" id="exampleFormControlFile1"/>
      </div>
      <div className="mb-3 col-auto">
        <button type="submit" className="btn btn-primary mb-3">SUBMIT</button>
      </div>
      </form>
    )
}

export default Post