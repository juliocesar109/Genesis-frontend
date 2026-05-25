import {

  useEffect,

  useState

} from "react"

import {

  Line

} from "react-chartjs-2"

import {

  Chart as ChartJS,

  CategoryScale,

  LinearScale,

  PointElement,

  LineElement,

  Title,

  Tooltip,

  Legend

} from "chart.js"


ChartJS.register(

  CategoryScale,

  LinearScale,

  PointElement,

  LineElement,

  Title,

  Tooltip,

  Legend

)


function ScoreChart() {

  const [dados, setDados] = useState(null)


  useEffect(() => {

    fetch(

      http://127.0.0.1:8080/historico/1

    )

    .then(

      resposta => resposta.json()

    )

    .then(

      data => {

        setDados(data)

      }

    )

  }, [])


  if (!dados) {

    return (

      <div style={{

        background: "#1a1a1a",

        padding: "20px",

        borderRadius: "14px",

        marginTop: "20px"

      }}>

        <h2>

          Carregando gráfico...

        </h2>

      </div>

    )

  }


  const data = {

    labels: dados.labels,

    datasets: [

      {

        label: "Score Financeiro",

        data: dados.scores,

        borderColor: "#00ff88",

        backgroundColor: "#00ff88"

      }

    ]

  }


  return (

    <div style={{

      background: "#1a1a1a",

      padding: "20px",

      borderRadius: "14px",

      marginTop: "20px"

    }}>

      <h2>

        Evolução Financeira

      </h2>


      <Line data={data} />

    </div>

  )

}

export default ScoreChart
