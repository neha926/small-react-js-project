import {Card} from "./components/Card";
import { SimpleCount } from "./components/simpleCount";

function App() {
  let imgObj={
    1:"https://res.cloudinary.com/ddcg0rzlo/image/upload/v1652470298/9StaF0UBJfih_df0248.gif",
    2:"https://media4.giphy.com/media/1gbqIc1fK8QgR3bHL7/giphy.gif?cid=790b7611a2f696d51a46ce892e420e77735707466a4abd3b&rid=giphy.gif&ct=g",
    3:"https://media1.giphy.com/media/z8n8dWgQ0mgEIyzlmV/giphy.gif?cid=790b7611a5ba988db1bc7457636dd163c28af6f6dbc84a77&rid=giphy.gif&ct=g",
    4:"https://media4.giphy.com/media/BKv6EPd7ZCgmMg0iQK/giphy.gif?cid=ecf05e47dwh9vdr5bezeb3lbg1bqy8y3kfe61f2oopjxa2jw&rid=giphy.gif&ct=g",
    5:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWgFLKislMoKo3PrbvmUoLbbAEn-qedY9GDwUYI7KoXQ&s=10"
  }
  return (
    <>
      <SimpleCount/>
      {/* <div className="flex flex-wrap w-full h-full gap-3 ml-3">
        <Card name="Yunsu" id={101} price={0.02} img={imgObj[1]}/>
        <Card name="Erin Egar" id={102} price={5.89} img={imgObj[2]}/>
        <Card name="Satoshi" id={103} price={9.08} img={imgObj[3]}/>
        <Card name="Yun" id={104} price={10.08} img={imgObj[4]}/>
        <Card name="Satoshi" id={103} price={9.08} img={imgObj[1]}/>
        <Card name="Yun" id={104} price={10.08} img={imgObj[5]}/>
      </div> */}
    </>
  );
}

export default App;
