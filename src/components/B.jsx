// import C from './C'
import { useContext } from 'react';
import MyContext from '../context/Context';

const B = () => {

    console.log("B component rendered");

   const obj = useContext(MyContext);

  return (
    <div>
     <h1>from component B {obj.name}</h1>
    </div>
  );
};

export default B;
