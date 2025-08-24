import React,{useState} from 'react'

export default function ColorPicker() {

    const [color,setcolor]=useState("#ffffff")

    function handlecolorchange(event){
        setcolor(event.target.value)
    }
  return (
    <div className='color-picker-container'>
      <h1>Color Picker</h1>
       <p>Selected Color: {color}</p>
          <div className='color-display' style={{backgroundColor: color}}>
      </div>
      <label>Select a Color : </label>
      <input className='color-input' type='color' value={color} onChange={handlecolorchange}/>
    </div>
  );
}
