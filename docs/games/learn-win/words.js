// English word, Spanish word, English clue, Spanish clue.
const topics = [['Animals','Animales'],['Food','Alimentos'],['Home','Casa'],['School','Colegio']]
const vocabulary = [
[
['cat','gato','It says meow.','Dice miau.'],
['dog','perro','It barks.','Ladra.'],
['fish','pez','It swims and has fins.','Nada y tiene aletas.'],
['bird','pájaro','It has feathers and a beak.','Tiene plumas y pico.'],
['apple','manzana','A red or green fruit with a small core.','Fruta roja o verde con pequeñas semillas en el centro.'],
['milk','leche','A white drink from a cow.','Bebida blanca que viene de la vaca.'],
['bread','pan','You make a sandwich with it.','Con él haces un bocadillo.'],
['egg','huevo','A hen lays it.','Lo pone la gallina.'],
['bed','cama','You sleep in it at night.','Duermes en ella por la noche.'],
['chair','silla','A seat for one person with a back.','Asiento con respaldo para una persona.'],
['door','puerta','You open it to enter a room.','La abres para entrar en una habitación.'],
['window','ventana','You can see the street through its glass.','Ves la calle a través de su cristal.'],
['pencil','lápiz','You write with it and can erase the marks.','Escribes con él y puedes borrar lo escrito.'],
['book','libro','You read its pages.','Lees sus páginas.'],
['ruler','regla','You draw straight lines with it.','Con ella dibujas líneas rectas.'],
['teacher','profesor','This person teaches your class.','Persona que da clase en el colegio.']
],[
['dolphin','delfín','A sea mammal that jumps and whistles.','Mamífero marino que salta y se comunica con silbidos.'],
['butterfly','mariposa','It starts as a caterpillar and grows colourful wings.','Primero es una oruga y después tiene alas de colores.'],
['turtle','tortuga','A reptile with a hard shell.','Reptil que lleva un caparazón duro.'],
['giraffe','jirafa','It eats leaves with the help of its very long neck.','Come hojas gracias a su cuello muy largo.'],
['carrot','zanahoria','An orange root that grows under the ground.','Raíz de color naranja que crece bajo tierra.'],
['cheese','queso','A food made from milk that melts on pizza.','Alimento hecho con leche que se funde sobre la pizza.'],
['honey','miel','Bees make this sweet food.','Las abejas hacen este alimento dulce.'],
['onion','cebolla','Cutting this vegetable can make you cry.','Cortar esta hortaliza puede hacerte llorar.'],
['mirror','espejo','You see your face in it when you brush your teeth.','Ves tu cara en él al lavarte los dientes.'],
['pillow','almohada','You rest your head on it in bed.','Apoyas la cabeza en ella al dormir.'],
['fridge','nevera','It keeps food cold in the kitchen.','Mantiene fría la comida en la cocina.'],
['towel','toalla','You use it to dry yourself after a shower.','La usas para secarte después de la ducha.'],
['scissors','tijeras','You use them to cut paper.','Las usas para cortar papel.'],
['dictionary','diccionario','A book that tells you what words mean.','Libro que explica el significado de las palabras.'],
['backpack','mochila','You carry your books in it on your back.','La llevas a la espalda con los libros dentro.'],
['glue','pegamento','You use it to stick paper to cardboard.','Lo usas para unir papel y cartón.']
]]
const phrases=[
[['Good morning','Buenos días','A greeting before lunch','Saludo por la mañana'],['Thank you','Muchas gracias','Someone helps you','Alguien te ayuda'],['My name is Ana','Me llamo Ana','Introduce yourself as Ana','Preséntate como Ana'],['See you tomorrow','Hasta mañana','You will meet again the next day','Os veréis al día siguiente'],['Happy birthday','Feliz cumpleaños','A friend turns ten','Un amigo cumple diez años'],['What time is it','Qué hora es','Ask about the time','Pregunta por la hora']],
[['Can I borrow your pencil','Me prestas tu lápiz','You need something to write with','Necesitas algo para escribir'],['I missed the bus','He perdido el autobús','You arrived too late at the bus stop','Has llegado tarde a la parada'],['How much does it cost','Cuánto cuesta','Ask about the price','Pregunta por el precio'],['I am looking for my keys','Estoy buscando mis llaves','You cannot open your front door','No puedes abrir la puerta de casa'],['It is raining again','Está lloviendo otra vez','You need your umbrella again','Necesitas el paraguas de nuevo'],['Could you repeat that','Puedes repetirlo','You did not hear the question','No has oído la pregunta']]]
