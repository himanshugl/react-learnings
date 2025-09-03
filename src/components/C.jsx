import  { useContext } from 'react';
import MyContext from '../context/Context';


const C = () => {

    console.log("C component rendered");

// const obj = {
//     message: "Hello from Component C"
// }

const obj = useContext(MyContext);

  return (
    <div>
      <h1> from component c {obj.message}</h1>

    </div>
  );
};

export default C;
