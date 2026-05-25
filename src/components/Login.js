import {

  useState

} from "react"


function entrar() {

  fetch(

    "http://127.0.0.1:8080/login",

    {

      method: "POST",

      headers: {

        "Content-Type":

        "application/json"

      },

      body: JSON.stringify({

        email: email,

        senha: password

      })

    }

  )

  .then(

    resposta => resposta.json()

  )

  .then(

    data => {

      console.log(data)

      if (

        data.status === "sucesso"

      ) {

        onLogin(

          data.user

        )

      }

    }

  )

}

  return (

    <div style={{

      background: "#0a0a0a",

      color: "white",

      minHeight: "100vh",

      display: "flex",

      justifyContent: "center",

      alignItems: "center"

    }}>

      <div style={{

        background: "#1a1a1a",

        padding: "30px",

        borderRadius: "16px",

        width: "300px"

      }}>

        <h1>

          GENESIS LOGIN

        </h1>


        <input

          placeholder="Email"

          value={email}

          onChange={

            e => setEmail(

              e.target.value

            )

          }

          style={{

            width: "100%",

            marginTop: "20px",

            padding: "10px"

          }}

        />


        <input

          placeholder="Senha"

          type="password"

          value={password}

          onChange={

            e => setPassword(

              e.target.value

            )

          }

          style={{

            width: "100%",

            marginTop: "10px",

            padding: "10px"

          }}

        />


        <button

          onClick={entrar}

          style={{

            width: "100%",

            marginTop: "20px",

            padding: "10px",

            background: "#00ff88",

            border: "none",

            fontWeight: "bold"

          }}

        >

          Entrar

        </button>

      </div>

    </div>

  )

}

export default Login
