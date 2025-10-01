import  React from "react"


function Header()
{
    const miNombre = "Francisco Vasquez"
    const miTitulo = "Tecnico TI, Soporte, Ordenador de cable, el weon de las pilas, el de las planillas excel, mueblista, el cabro de las impresoras, el weon de las tintas, aseo y ornato, acargo del wi-fi, niñero de MHT, Electricista, Prevencionista de Riesgo, soporte apilador yallet"
    const miFoto = "	https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCpGx-yZscXTJyuJUAn_gvvfSa2Y2_iuGfwA&s"
    const miUbicacion = "Mas pa' haya que haca"
    
    return (
        <header className="bg-primary text-white py-5">
            <div className="container">
                <div className="row align-items-center"> 
                    {/*Foto PErfil */}
                    <div className="col-md-3 text-center mb-3 mb-md-0"> 
                        <img
                            src={miFoto}
                            alt={`Foto de ${miNombre}`} 
                            className="rounded-circle img-fluid border border-white" 
                            style={{maxWidth:'150px'}} 
                        />
                    </div>
                    <div className ="col-md-9">
                        <h1 className="display-4 fw-bold b-2">
                            {miNombre}
                        </h1>
                        <h2 className= "h3 mb-3">
                            {miTitulo}
                        </h2>
                        <p classNme="mb-0">
                            {miUbicacion}
                        </p>
                    </div>
                </div>
            </div>
        </header>
    ) 
}
export default Header;