import { useState } from "react";

function App() {
  const initialData = [
    {
      id: 1,
      label: "Fruits",
      checked: false,
      children: [
        { id: 2, label: "Apple", checked: false },
        { id: 3, label: "Banana", checked: false },
        {
          id: 4,
          label: "Citrus",
          checked: false,
          children: [
            { id: 5, label: "Orange", checked: false },
            { id: 6, label: "Lemon", checked: false },
          ],
        },
      ],
    },
    // another parent group
    {
      id: 7,
      label: "Vegetables",
      checked: false,
      children: [
        { id: 8, label: "Carrot", checked: false },
        { id: 9, label: "Spinach", checked: false },
      ],
    },
  ];

  function handleChange(id,isChecked){
    let result=traverse(data,id,isChecked)
    setData(result)

    
    
    

  }

  function traverse(data,id,isChecked){
    return data.map((item)=>{
      if(item.id==id){
        return {
          ...item,
          checked: isChecked,
          children:item.children?checkChildrens(item.children,isChecked):undefined


        }
      }
      else if(item.children){
        return {
          ...item,
          children:traverse(item.children,id,isChecked)
        }

      }
      else
        return item
    })

  }

  function checkChildrens(data,isChecked){
    return data.map((item)=>(
      {
        ...item,
      checked:isChecked,
      children:item.children?checkChildrens(item.children,isChecked):undefined
      }
      
    ))
    
  }

  const [data, setData] = useState(initialData);
  const render = (nodes) => {
    return (
      <ul style={{ listStyle: "none" }}>
        {nodes.map((item) => (
          <li key={item.id}>
            <input type="checkbox" checked={item.checked} onChange={(e)=>handleChange(item.id,e.target.checked)}></input>
            {item.label}
            {item.children && render(item.children)}
          </li>
        ))}
      </ul>
    );
  };
  return <div>{render(data)}</div>
}

export default App;
