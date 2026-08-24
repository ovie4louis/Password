const ValidPassword = () => <h1>Valid Password</h1>
const InvalidPassword = () => <h1>Invalid Password</h1>

const Password = ({isvalid}) => {
 // if(isvalid){
  // return <ValidPassword/>
 // }

 // return <InvalidPassword/>

 return isvalid? <ValidPassword/>:<InvalidPassword/>
}


const App = () => {
  return (<section>
    <Password isvalid={false}/>
    </section>)
}

export default App                           