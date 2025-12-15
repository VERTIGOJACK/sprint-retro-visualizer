import { useEffect, useRef, useState } from "react"
import { Chart } from "chart.js/auto"
import { getRetro } from "./chartService"
import zoomPlugin from "chartjs-plugin-zoom"

Chart.register(zoomPlugin);

const options : any = {
  responsive: true,
  plugins: {
    zoom: {
      pan: {
        enabled: true,
        mode: "x", // or "y" / "xy"
      },
      zoom: {
        wheel: {
          enabled: true,
        },
        pinch: {
          enabled: true,
        },
        mode: "x",
      },
    },
  },
}

const map : any ={
  1:"Clarity",
  2:"Energy",
  3:"Psychological Safety",
  4:"Work-life Balance",
  5:"Confidence",
  6:"Efficiency"
}

const SummaryChart = ({json}:any) => {
  const canvasRef :any = useRef(null) 
  const chartRef :any = useRef(null)

  useEffect( () => {

 
    if (!canvasRef.current || Object.keys(json).length==0) return

          chartRef.current?.destroy()


             const data : any = 
   { 1:[],
  2:[],
  3:[],
  4:[],
  5:[],
  6:[]}

   const labels : Array<any> = [];

   const temp = json.sort((a:any,b:any)=>{
    const startWeekA = parseInt(a.board.title.split(" ")[1])
     const startWeekB = parseInt(b.board.title.split(" ")[1])
    return startWeekA-startWeekB
   })

      console.log(temp)

   // all retrospectives
   temp.forEach((item :any) => {
    const results:any = {}
    labels.push(item.board.title)

    const votes = item.board.teamEffectivenessMeasurementVoteCollection;
    if(votes.length>0){

      // all users who voted 
      votes.forEach((user:any) => {
        user.responses.forEach((response:any)=>{
          const val = results[response.questionId] ?? 0;
          results[response.questionId] = val+response.selection
        })
      });
      
      Object.keys(results).forEach((key)=>{
        const curr = results[key]; 
        data[key].push(Math.round((curr / votes.length)*100)/100)
      })
    }
    else{
      Object.keys(data).forEach((key)=>{
        const arr = data[key]
        arr.push(0);
      })
    }
    });

   console.log(data)
   console.log(labels)

    chartRef.current = new Chart(canvasRef.current, {
      type: "line",
      data: {
        labels: labels,
        datasets: Object.keys(data).map((key)=>{

          return {
             label:map[key],
            data: data[key],
            segment:{

        
            },
            fill: false,
              tension: 0.3
          }
        }) 
        },options:options
    })    

    return () => {
      chartRef.current?.destroy()
    }
  }, [json])

  return <div style={{display:"flex",width:"100%",height:"100%",justifyContent:"center"}}>
   <canvas ref={canvasRef} width={1920} height={1080} style={{display:"flex",width:"100%",height:"100%"}} /> </div>
}

export default SummaryChart
