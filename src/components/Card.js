function Card({

  titulo,

  valor,

  cor

}) {

  return (

    <div style={{

      background: "#1a1a1a",

      padding: "20px",

      borderRadius: "14px",

      marginTop: "20px",

      border: `1px solid ${cor}`

    }}>

      <h2>

        {titulo}

      </h2>


      <p style={{

        color: cor,

        fontSize: "28px",

        fontWeight: "bold"

      }}>

        {valor}

      </p>

    </div>

  )

}

export default Card
