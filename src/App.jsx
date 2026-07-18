import Student from "./Student";

function App() {
  return (
    <>
      <Student name="nika" age={20} isStudent={true} />
      <Student name="gio" age={35} isStudent={false} />
      <Student name="patrick" age={25} isStudent={false} />
      <Student name="David" age={22} isStudent={true} />
      <Student name="beso" age={45} isStudent={false} />
      <Student name="jacob" age={55} isStudent={false} />
    </>
    
    
  );
}


export default App;