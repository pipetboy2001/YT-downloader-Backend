# 🎬 YouTube Video Downloader Backend

Un backend simple en **Node.js + Express** para sacar info y descargar videos de YouTube con `@distube/ytdl-core`.

----------

## 🚀 Cómo usarlo

1.  Clonar el repo (o copiar el proyecto)
    
2.  Instalar dependencias:
    

`npm install` 

3.  Correr en modo desarrollo (con nodemon):
    

`npm run dev` 

O correr normal:

`npm start` 

El servidor va a estar escuchando en `http://localhost:3001`

----------

## 📦 Endpoints

### 1. Obtener info del video

-   URL: `POST /api/video-info`
    
-   Body (JSON):
    



`{  "url":  "https://www.youtube.com/watch?v=XXXXXXXXXXX"  }` 

-   Respuesta:
   
        { 
	        "title": "Título del video",
	        "lengthSeconds": "Duración en segundos",
	        "thumbnails": [ /* array de thumbnails */ ],
	        "author": "Nombre del canal",
	        "viewCount": "Cantidad de vistas",
	        "formats": [
		       {
	          "quality": "720p",
	          "mimeType": "video/mp4",
	          "url": "https://..."
		        }
		        // ...
		    ]
	    }



----------

### 2. Descargar video o audio

-   URL: `POST /api/download`
    

`{  "url":  "https://www.youtube.com/watch?v=XXXXXXXXXXX",  "format":  "mp4"  // o "mp3"  }` 

-   Respuesta:
Descarga directa del video o audio según el formato pedido.

----------

## ⚠️ Notas

-   Solo acepta URLs válidas de YouTube.
    
-   Para formato `mp3` se descarga solo el audio.
    
-   Para formato `mp4` se descarga video con audio.
    

----------

## 💻 Tecnologías usadas

-   Node.js
    
-   Express
    
-   @distube/ytdl-core
    
-   Cors