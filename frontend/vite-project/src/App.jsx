import { useState } from "react"
import UploadImg from "../src/assets/upload.webp"


function App() {

  const [ img, setimg ] = useState(null)
  const [ title, setTitle ] = useState("")
  const [price, setPrice ] = useState("")

  const upload = (event) => {
    setimg(event.target.files[0])
  }

  const formData=new FormData()
  formData.append("upload",img)

  function addData(event){
    event.preventDefault()
    fetch("http://localhost:4001/upload",{
      method:"POST",
      body:formData,
    }).then((res)=>res.json())
    .then((data)=>{
      fetch("http://localhost:4001/post_product",{
        method:"POST",
        headers:{
          "Content-type":"application/json"
        },
        body:JSON.stringify({
          title,
          price,
          img:data.imgURL
        })
      }).then((res)=>res.json())
      .then((data)=>alert(data.message))
    })
  }

  return (
    <>
      <h1>Upload Data</h1>
      <form onSubmit={addData}>
        <input type="text" placeholder="title.." value={title} onChange={(a) => setTitle(a.target.value)} />
        <input type="text" placeholder="price.." value={price} onChange={(A) => setPrice(A.target.value)} />
        <label htmlFor="img">
          <img
            src={img ? URL.createObjectURL(img) : UploadImg} alt="" style={{ width: "100px", height: "100px" }}
          />
        </label>
        <input type="file" id="img" placeholder="img" style={{ display: "none" }} onChange={upload} />
        <button type="submit">Submit</button>
      </form>
    </>
  )
}

export default App
