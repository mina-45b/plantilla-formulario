//Escript para crear plantillas
// Función para cargar un archivo HTML en un contenedor
function cargarComponente(file, placeholderId) {
    fetch(file)
        .then(response => {
            if (response.ok) {
                return response.text();
            }
            throw new Error('Error al cargar ' + file);
        })
        .then(data => {
            document.getElementById(placeholderId).innerHTML = data;
            // document.querySelector('#placeholderId').innerHTML = data;

            if (placeholderId === "main") {

                /// Explicacion del profe

                /*document.querySelector('#boton1').addEventListener('click', () => {
                    const botones = document.querySelector('.botones');
                    const texto = document.querySelector('.text');
                    const formularioAcceder = document.querySelector('.acceder');

                    botones.style.display = 'none';
                    texto.style.display = 'none';

                    formularioAcceder.style.display = 'block';

                    document.querySelector('#cerrar1').addEventListener('click', () => {
                        botones.style.display = 'flex';
                        texto.style.display = 'flex';

                        formularioAcceder.style.display = 'none';
                    });
                });

                document.querySelector('#boton2').addEventListener('click', () => {
                    const botones = document.querySelector('.botones');
                    const texto = document.querySelector('.text');
                    const formularioRegistro = document.querySelector('.registrarse');

                    botones.style.display = 'none';
                    texto.style.display = 'none';

                    formularioRegistro.style.display = 'block';

                    document.querySelector('#cerrar2').addEventListener('click', () => {
                        botones.style.display = 'flex';
                        texto.style.display = 'flex';

                        formularioRegistro.style.display = 'none';
                    });
                });*/


                /// version con funciones

                const botonAbrir = document.querySelectorAll('.boton');
                const botonCerrar = document.querySelectorAll('.closeBtn');

                const botones = document.querySelector('.botones');
                const texto = document.querySelector('.text');

                botonAbrir.forEach(elemento => {
                    abrirFormulario(elemento)
                });

                function abrirFormulario(idElemento) {

                    idElemento.addEventListener('click', () => {

                        botones.classList.remove('animated-element2');
                        texto.classList.remove('animated-element2');

                        //control
                        console.log(botones.classList);

                        botones.classList.add('animated-element');
                        texto.classList.add('animated-element');

                        setTimeout(() => {
                            botones.style.display = 'none';
                            texto.style.display = 'none';
                        }, 500);



                        //setTimeout(() => {
                        if (idElemento.id === 'boton1') {
                            const formularioAcceder = document.querySelector('.acceder');

                            formularioAcceder.classList.remove('animated-element');
                            formularioAcceder.classList.add('animated-element2');

                            setTimeout(() => {
                                formularioAcceder.style.display = 'block';
                            }, 500);

                            cerrarFormulario(formularioAcceder);

                        } else if (idElemento.id === 'boton2') {
                            const formularioRegistro = document.querySelector('.registrarse');

                            formularioRegistro.classList.remove('animated-element');
                            formularioRegistro.classList.add('animated-element2');

                            setTimeout(() => {
                                formularioRegistro.style.display = 'block';
                            }, 500);


                            cerrarFormulario(formularioRegistro);

                        } else {
                            console.log('no es el boton que buscas');
                        }
                        //  }, 500);



                    });
                }

                function cerrarFormulario(formulario) {

                    botonCerrar.forEach(elemento => {

                        elemento.addEventListener('click', () => {

                            botones.classList.remove('animated-element');
                            texto.classList.remove('animated-element');

                            botones.classList.add('animated-element2');
                            texto.classList.add('animated-element2');

                            setTimeout(() => {
                                botones.style.display = 'flex';
                                texto.style.display = 'flex';
                            }, 500);


                            if (elemento.id === 'cerrar1') {

                                formulario.classList.remove('animated-element2');
                                formulario.classList.add('animated-element');

                                setTimeout(() => {
                                    formulario.style.display = 'none';
                                }, 500);

                            } else if (elemento.id === 'cerrar2') {

                                formulario.classList.remove('animated-element2');
                                formulario.classList.add('animated-element');

                                setTimeout(() => {
                                    formulario.style.display = 'none';
                                }, 500);
                            } else {
                                console.log('no es el boton que buscas');
                            }
                        });
                    });
                }



                /// Version 0

                /*const botonAcceder = document.querySelector('#boton1');
                 const botonRegistrarse = document.querySelector('#boton2');


                 const formularioAcceder = document.querySelector('.acceder');
                
                const formularioRegistro= document.querySelector('.registrarse');

                const botones = document.querySelector('.botones');
                const texto = document.querySelector('.text');

                const botonCerrar = document.querySelectorAll('.closeBtn');
                


                botonAcceder.addEventListener('click', () => {
                     formularioAcceder.style.display='block';
                    
                    botones.style.display='none';

                   texto.style.display='none';

                     // alert("Hola Acceder");

                    
                 });

                 botonRegistrarse.addEventListener('click', () => {
                     formularioRegistro.style.display='block';
                    
                    botones.style.display='none';

                     texto.style.display='none';

   
                 });

                botonCerrar.forEach(elemento => {
                     elemento.addEventListener('click', () => {

                        formularioAcceder.style.display='none';
                        formularioRegistro.style.display='none';
    
                        botones.style.display='flex';
                         texto.style.display='flex';
                     });
             });*/



            }
        })
        .catch(error => {
            console.error('Error:', error);
        });
}



// Cargar las partes al cargar la página
window.onload = () => {
    cargarComponente('header.html', 'header');
    cargarComponente('nav.html', 'nav');
    cargarComponente('main.html', 'main');
    cargarComponente('footer.html', 'footer');
};