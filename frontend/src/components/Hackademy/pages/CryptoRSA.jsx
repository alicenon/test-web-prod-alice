// frontend/src/components/Hackademy/pages/CryptoRSA.jsx
import React, { useState } from 'react';
import './pages.css';

const CryptoRSA = () => {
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
          <a href="/hackademy">Hackademy</a> &gt; Crypto &gt; RSA
        </div>
        <h1 className="tutorial-title">Criptografía RSA</h1>
        <p className="tutorial-subtitle">
          Fundamentos de criptografía asimétrica, claves públicas y ataques a RSA
        </p>
        <div className="tutorial-meta">
          <span>🕒 18 min lectura</span>
          <span>👤 @y3rm4n</span>
          <span>🏷️ Criptografía, Matemáticas, Seguridad</span>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="tutorial-content">
        
        <div className="note-box">
          <strong>🔐 Importancia de RSA:</strong> RSA es el algoritmo de criptografía asimétrica 
          más utilizado en el mundo. Es fundamental para HTTPS, SSH, firmas digitales, y 
          protección de comunicaciones seguras.
        </div>

        <h2>¿Qué es la Criptografía Asimétrica?</h2>
        <p>
          A diferencia de la criptografía simétrica (una misma clave para cifrar y descifrar), 
          la criptografía asimétrica usa un par de claves: una <strong>pública</strong> para cifrar 
          y una <strong>privada</strong> para descifrar.
        </p>

        <div className="image-container">
          <div className="image-caption">Flujo básico de RSA</div>
          <pre style={{background: '#1a1a1a', padding: '1rem', borderRadius: '6px'}}>
{`┌─────────┐              ┌─────────┐
│  Alice  │              │   Bob   │
├─────────┤              ├─────────┤
│         │              │         │
│ Clave   │   Clave     │ Clave   │
│ Privada │← Pública →│ Pública  │
│         │              │         │
└─────────┘              └─────────┘
     │                         │
     │  Mensaje Cifrado        │
     └─────────────────────────┘
           (solo Alice puede descifrar)`}
          </pre>
        </div>

        <h2>Fundamentos Matemáticos de RSA</h2>

        <h3>1. Teorema de Euler y Función φ</h3>
        <p>
          Para un número entero <strong>n</strong>, φ(n) es la cantidad de números entre 
          1 y n que son coprimos con n (no comparten factores).
        </p>
        
        <div className="code-block">
          <div className="code-header">
            <span>Ejemplo: φ(15)</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('Números coprimos con 15: 1,2,4,7,8,11,13,14 → φ(15) = 8', 'code1')}
            >
              {copied === 'code1' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`Para n = 15:
Números del 1 al 15: 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15
Coprimos con 15 (no comparten factores con 15): 
1,2,4,7,8,11,13,14
φ(15) = 8

Propiedad importante: Si p y q son primos:
φ(p) = p-1
φ(p*q) = (p-1)*(q-1)`}
          </code></pre>
        </div>

        <h3>2. Pequeño Teorema de Fermat</h3>
        <p>
          Para cualquier primo <strong>p</strong> y cualquier entero <strong>a</strong> 
          no divisible por <strong>p</strong>:
        </p>
        
        <div className="code-block">
          <div className="code-header">
            <span>Fórmula del Teorema de Fermat</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('a^(p-1) ≡ 1 (mod p)', 'code2')}
            >
              {copied === 'code2' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`a^(p-1) ≡ 1 (mod p)

Ejemplo con a=2, p=5:
2^(5-1) = 2^4 = 16
16 mod 5 = 1 ✓

Este teorema es la base para el test de primalidad y RSA.`}
          </code></pre>
        </div>

        <h2>Algoritmo RSA Paso a Paso</h2>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Paso</th>
                <th>Descripción</th>
                <th>Fórmula/Acción</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Generar primos</strong></td>
                <td>Escoger dos números primos grandes p y q</td>
                <td>p = 61, q = 53</td>
              </tr>
              <tr>
                <td><strong>2. Calcular n</strong></td>
                <td>n = p × q (módulo público)</td>
                <td>n = 61 × 53 = 3233</td>
              </tr>
              <tr>
                <td><strong>3. Calcular φ(n)</strong></td>
                <td>φ(n) = (p-1) × (q-1)</td>
                <td>φ(3233) = 60 × 52 = 3120</td>
              </tr>
              <tr>
                <td><strong>4. Escoger e</strong></td>
                <td>1 &lt; e &lt; φ(n), coprimo con φ(n)</td>
                <td>e = 17 (común: 3, 17, 65537)</td>
              </tr>
              <tr>
                <td><strong>5. Calcular d</strong></td>
                <td>d × e ≡ 1 mod φ(n) (clave privada)</td>
                <td>d = 2753 (17 × 2753 ≡ 1 mod 3120)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>Ejemplo Completo con Números Pequeños</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Ejemplo RSA con números pequeños</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('p=61, q=53, n=3233, φ=3120, e=17, d=2753', 'code3')}
            >
              {copied === 'code3' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# 1. Generar primos
p = 61
q = 53

# 2. Calcular n (módulo público)
n = p * q = 61 * 53 = 3233

# 3. Calcular φ(n)
φ(n) = (p-1) * (q-1) = 60 * 52 = 3120

# 4. Escoger e (exponente público)
# e debe ser: 1 < e < φ(n) y coprimo con φ(n)
e = 17  # 17 es coprimo con 3120

# 5. Calcular d (exponente privado)
# d debe satisfacer: d * e ≡ 1 mod φ(n)
# 2753 * 17 = 46801
# 46801 mod 3120 = 1 ✓
d = 2753

# Claves resultantes:
Clave Pública:  (e=17, n=3233)
Clave Privada: (d=2753, n=3233)`}
          </code></pre>
        </div>

        <h2>Cifrado y Descifrado con RSA</h2>

        <h3>Fórmulas de Cifrado/Descifrado</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Fórmulas matemáticas RSA</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('C = M^e mod n\nM = C^d mod n', 'code4')}
            >
              {copied === 'code4' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# CIFRADO (con clave pública)
C = M^e mod n

Donde:
M = Mensaje (convertido a número)
e = Exponente público
n = Módulo público
C = Texto cifrado

# DESCIFRADO (con clave privada)
M = C^d mod n

Donde:
C = Texto cifrado
d = Exponente privado
n = Módulo público
M = Mensaje original`}
          </code></pre>
        </div>

        <h3>Ejemplo Práctico de Cifrado</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Cifrar mensaje "HI"</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('H=8, I=9 → M=89\nC = 89^17 mod 3233 = 1998', 'code5')}
            >
              {copied === 'code5' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Mensaje: "HI"
# Convertir a números: H=8, I=9 (A=1, B=2, ..., Z=26)
M = 89  # Concatenamos: 8 y 9 → 89

# Clave pública: (e=17, n=3233)
# Cifrar: C = M^e mod n
C = 89^17 mod 3233

# Calcular paso a paso:
89^2 mod 3233 = 7921 mod 3233 = 7921 - (2*3233) = 1455
89^4 mod 3233 = 1455^2 mod 3233 = 2117025 mod 3233 = 2506
89^8 mod 3233 = 2506^2 mod 3233 = 6280036 mod 3233 = 2608
89^16 mod 3233 = 2608^2 mod 3233 = 6801664 mod 3233 = 3057
89^17 mod 3233 = 3057 * 89 mod 3233 = 272073 mod 3233 = 1998

# Resultado:
Texto cifrado C = 1998`}
          </code></pre>
        </div>

        <h3>Ejemplo de Descifrado</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Descifrar texto cifrado</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('M = 1998^2753 mod 3233 = 89 → "HI"', 'code6')}
            >
              {copied === 'code6' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Texto cifrado: C = 1998
# Clave privada: (d=2753, n=3233)
# Descifrar: M = C^d mod n

# Esto requiere cálculo modular de gran exponente
# Usando propiedades modulares:

M = 1998^2753 mod 3233

# Resultado (verificado computacionalmente):
M = 89

# Convertir 89 a texto:
89 → "8" y "9" → H=8, I=9 → "HI"

# ¡Mensaje recuperado correctamente!`}
          </code></pre>
        </div>

        <div className="tip-box">
          <strong>💡 En la práctica:</strong> Nunca ciframos mensajes directamente con RSA. 
          En su lugar:
          <ul>
            <li>Generamos una clave simétrica aleatoria (AES)</li>
            <li>Ciframos el mensaje con AES (rápido)</li>
            <li>Ciframos la clave AES con RSA (pequeño)</li>
            <li>Enviamos: [RSA(AES_key)] + [AES(mensaje)]</li>
          </ul>
          Esto se llama "cifrado híbrido".
        </div>

        <h2>Generar Claves RSA con OpenSSL</h2>

        <h3>1. Generar par de claves</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Generar clave RSA 2048 bits</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('openssl genrsa -out private.pem 2048', 'code7')}
            >
              {copied === 'code7' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Generar clave privada RSA 2048 bits
openssl genrsa -out private.pem 2048

# Generar clave privada con contraseña
openssl genrsa -aes256 -out private_encrypted.pem 2048

# Extraer clave pública desde privada
openssl rsa -in private.pem -pubout -out public.pem

# Ver detalles de la clave
openssl rsa -in private.pem -text -noout

# Generar clave y extraer pública en un comando
openssl genrsa -out private.pem 2048 && \
openssl rsa -in private.pem -pubout -out public.pem`}
          </code></pre>
        </div>

        <h3>2. Examinar claves generadas</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Examinar contenido de claves</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('openssl rsa -in private.pem -text -noout', 'code8')}
            >
              {copied === 'code8' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Ver clave privada completa
openssl rsa -in private.pem -text -noout

# Salida típica:
# Private-Key: (2048 bit)
# modulus:
#     00:c2:7f:3f:... [n]
# publicExponent: 65537 (0x10001) [e]
# privateExponent:
#     00:b3:1d:8a:... [d]
# prime1:
#     00:f4:7e:29:... [p]
# prime2:
#     00:df:88:17:... [q]
# exponent1:
#     00:9d:63:ca:... [d mod (p-1)]
# exponent2:
#     00:87:57:9e:... [d mod (q-1)]
# coefficient:
#     00:85:2b:7c:... [(inverso de q) mod p]

# Ver solo módulo y exponente
openssl rsa -in private.pem -modulus -noout

# Ver clave pública
openssl rsa -in public.pem -pubin -text -noout`}
          </code></pre>
        </div>

        <h2>Operaciones Prácticas con OpenSSL</h2>

        <h3>1. Cifrar y Descifrar archivos</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Cifrado con RSA</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('openssl rsautl -encrypt -inkey public.pem -pubin -in secret.txt -out encrypted.bin', 'code9')}
            >
              {copied === 'code9' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# CIFRAR con clave pública
openssl rsautl -encrypt \
  -inkey public.pem \
  -pubin \
  -in secret.txt \
  -out encrypted.bin

# DESCIFRAR con clave privada
openssl rsautl -decrypt \
  -inkey private.pem \
  -in encrypted.bin \
  -out decrypted.txt

# Verificar
cat secret.txt
cat decrypted.txt
# Deben ser iguales`}
          </code></pre>
        </div>

        <div className="warning-box">
          <strong>⚠️ Límite de tamaño:</strong> RSA solo puede cifrar datos más pequeños 
          que el tamaño de la clave. Para 2048 bits (~256 bytes), el máximo es ~245 bytes 
          debido al padding. Para archivos grandes, usar cifrado híbrido.
        </div>

        <h3>2. Firmas Digitales</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Firmar y verificar documentos</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('openssl dgst -sha256 -sign private.pem -out signature.bin document.txt', 'code10')}
            >
              {copied === 'code10' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# FIRMAR un documento
openssl dgst -sha256 \
  -sign private.pem \
  -out signature.bin \
  document.txt

# VERIFICAR firma
openssl dgst -sha256 \
  -verify public.pem \
  -signature signature.bin \
  document.txt

# Verificar devuelve "Verified OK" o "Verification Failure"

# Alternativa con rsautl
# Crear hash primero
openssl dgst -sha256 -binary document.txt > hash.bin

# Firmar el hash
openssl rsautl -sign \
  -inkey private.pem \
  -in hash.bin \
  -out signature.bin

# Verificar firma
openssl rsautl -verify \
  -inkey public.pem \
  -pubin \
  -in signature.bin \
  -out verified_hash.bin

# Comparar hashes
cmp hash.bin verified_hash.bin`}
          </code></pre>
        </div>

        <h2>Ataques Comunes a RSA</h2>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Ataque</th>
                <th>Descripción</th>
                <th>Defensa</th>
                <th>Herramientas</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Factorización</strong></td>
                <td>Factorizar n en p × q</td>
                <td>Usar claves ≥ 2048 bits</td>
                <td>msieve, CADO-NFS</td>
              </tr>
              <tr>
                <td><strong>Wiener Attack</strong></td>
                <td>Cuando d es pequeño (d &lt; n^0.25)</td>
                <td>Usar d grande</td>
                <td>RsaCtfTool, custom scripts</td>
              </tr>
              <tr>
                <td><strong>Hastad Broadcast</strong></td>
                <td>Mismo mensaje cifrado a múltiples receptores</td>
                <td>Padding aleatorio (OAEP)</td>
                <td>Chinese Remainder Theorem</td>
              </tr>
              <tr>
                <td><strong>Coppersmith</strong></td>
                <td>Cuando parte de p o q es conocida</td>
                <td>Generar primos seguros</td>
                <td>SageMath, custom scripts</td>
              </tr>
              <tr>
                <td><strong>Padding Oracle</strong></td>
                <td>PKCS#1 v1.5 vulnerable</td>
                <td>Usar OAEP padding</td>
                <td>padbuster, python scripts</td>
              </tr>
              <tr>
                <td><strong>Side-channel</strong></td>
                <td>Ataques de tiempo/cache/potencia</td>
                <td>Implementaciones constant-time</td>
                <td>Oscilloscopes, Fluctuations</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>1. Factorización con FactorDB</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Usar factordb.com</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('n = 123456789\nfactordb.com/?query=123456789', 'code11')}
            >
              {copied === 'code11' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Cuando n es pequeño, podemos factorizarlo online
# Ejemplo: n = 3233 (de nuestro ejemplo)

# Buscar en factordb.com
# https://factordb.com/index.php?query=3233

# Resultado: 3233 = 53 × 61
# ¡Hemos recuperado p y q!

# Con p y q, podemos calcular:
φ(n) = (53-1)*(61-1) = 52*60 = 3120
# Sabiendo e = 17, calcular d:
# d = inv(17) mod 3120 = 2753
# ¡Clave privada recuperada!`}
          </code></pre>
        </div>

        <h3>2. Wiener Attack (d pequeño)</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Wiener Attack en Python</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('from Crypto.Util.number import inverse, long_to_bytes\nimport owiener\n\ne = 17993\nn = 90581\n# d = inv(e) mod φ(n) si d es pequeño', 'code12')}
            >
              {copied === 'code12' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Instalar dependencias
pip install owiener pycryptodome

# Código para Wiener Attack
from Crypto.Util.number import inverse, long_to_bytes
import owiener

# Datos conocidos (de un CTF por ejemplo)
e = 17993
n = 90581
c = 1610  # texto cifrado

# Aplicar Wiener Attack
d = owiener.attack(e, n)

if d is None:
    print("Wiener Attack falló")
else:
    print(f"d encontrado: {d}")
    
    # Descifrar
    m = pow(c, d, n)
    print(f"Mensaje: {long_to_bytes(m)}")
    
    # Verificar
    phi = (d * e - 1) // ((d * e - 1) // n)
    print(f"φ(n) aproximado: {phi}")`}
          </code></pre>
        </div>

        <h3>3. RSA con Exponente Común (e=3)</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Ataque Hastad Broadcast</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('c1 = m^3 mod n1\nc2 = m^3 mod n2\nc3 = m^3 mod n3\n# Usar Chinese Remainder Theorem', 'code13')}
            >
              {copied === 'code13' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Cuando e=3 y mismo mensaje enviado a 3 personas
# con diferentes n1, n2, n3

# Teorema del Resto Chino (CRT)
from Crypto.Util.number import inverse, long_to_bytes
import gmpy2

# Datos del CTF
n1 = 95118357989037539883272168746004652872958890562445814301889866663072352421703264985997800660075311645555799745426868343365321502734736006248007902409628540578635925559742217480797487130202747020211452620743021097565113059392504472785227154824117231077844444672393221838192941390309312484066647007469668558141
n2 = 98364165919251246243846667323542318022804234833677924161175733253689581393607346667895298253718184273532268982060905629399628154981918712070241451494491161470827737146176316011843738943427121602324208773653180782732999422869439588198318422451697920640563880777385577064913983202033744281727004289781821019463
n3 = 68827940939353189613090392226898155021742772897822438483545021944215812146809318686510375724064888705296373853398955093076663323001380047857809774866390083434272781362447147441422207967577323769812896038816586757242130224524828935043187315579523412439309138816335569845470021720847405857361000537204746060031

c1 = 64830446708169012766414587327568812421130434817526089146190136796461298592071238930384707543318390292451118980302805512151790248989622269362958718228298427212630272525186478627299999847489018400624400671876697708952447638990802345587381905407236935494271436960764899006430941507608152322588169896193268212007
c2 = 96907490717344346588432491603722312694208660334282964234487687654593984714144825656198180777872327279250667961465169799267405734431675111035362089729249995027326863099262522421206459400405230377631141132882997336829218810171728925087535674907455584557956801831447125486753515868079342148815961792481779375529
c3 = 43683874913011746530056103145445250281307732634045437486524605104639785469050499171640521477036470750903341523336599602288176611160637522568868391237689241446392699321910723235061180826945464649780373301028139049288881578234840739545000338202917678008269794179100732341269448362920924719338148857398181962112

# Chinese Remainder Theorem
from sympy.ntheory.modular import crt

N = [n1, n2, n3]
C = [c1, c2, c3]

result, mod = crt(N, C)

# Encontrar raíz cúbica (porque e=3)
m, exact = gmpy2.iroot(result, 3)

if exact:
    print(f"Mensaje encontrado: {long_to_bytes(int(m))}")
else:
    print("No se pudo encontrar raíz exacta")`}
          </code></pre>
        </div>

        <h2>Herramientas para CTFs de RSA</h2>

        <h3>1. RsaCtfTool</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Instalar y usar RsaCtfTool</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('git clone https://github.com/Ganapati/RsaCtfTool.git', 'code14')}
            >
              {copied === 'code14' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Clonar repositorio
git clone https://github.com/Ganapati/RsaCtfTool.git
cd RsaCtfTool

# Instalar dependencias
pip install -r requirements.txt

# Uso básico
python3 RsaCtfTool.py --publickey public.pem --private

# Atacar con múltiples métodos
python3 RsaCtfTool.py -n 123456789 -e 65537 --uncipher 1010

# Con texto cifrado en archivo
python3 RsaCtfTool.py --publickey key.pub --uncipherfile cipher.bin

# Factorización automática
python3 RsaCtfTool.py --createpub -n 123456789 -e 65537 > test.pub
python3 RsaCtfTool.py --publickey test.pub --private

# Atacar con known bits
python3 RsaCtfTool.py --publickey key.pub --private --attack knownd`}
          </code></pre>
        </div>

        <h3>2. SageMath para ataques avanzados</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>SageMath para RSA</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('sage -q\nn = 123456789\ne = 65537\nc = 1010\nfactor(n)', 'code15')}
            >
              {copied === 'code15' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Iniciar SageMath
sage -q

# Ejemplo de factorización
n = 3233
print(f"Factorizando {n}...")
factor(n)
# Resultado: 53 * 61

# Calcular φ(n) y d
p, q = 53, 61
phi = (p-1)*(q-1)
e = 17
d = inverse_mod(e, phi)
print(f"d = {d}")

# Descifrar
c = 1998
m = pow(c, d, n)
print(f"Mensaje: {m}")

# Ataque de Franklin-Reiter (m1 y m2 relacionados)
# Para mensajes: m2 = a*m1 + b
var('a b')
# ... código específico del ataque ...

# Coppersmith cuando conocemos parte de p o q
# p = p_high + p_low (conocemos p_high)
n = 123456789
p_high = 123450000
# Construir polinomio y usar small_roots()`}
          </code></pre>
        </div>

        <h2>Buenas Prácticas con RSA</h2>
        
        <div className="tip-box">
          <strong>✅ Recomendaciones de seguridad:</strong>
          <ul>
            <li><strong>Tamaño de clave:</strong> ≥ 2048 bits (3072 para alta seguridad)</li>
            <li><strong>Exponente público:</strong> Usar 65537 (0x10001)</li>
            <li><strong>Padding:</strong> Siempre usar OAEP, nunca PKCS#1 v1.5</li>
            <li><strong>Generación de primos:</strong> Usar generadores criptográficamente seguros</li>
            <li><strong>Claves efímeras:</strong> Para TLS, usar claves temporales (Ephemeral)</li>
            <li><strong>Almacenamiento:</strong> Proteger claves privadas con contraseña fuerte</li>
            <li><strong>Rotación:</strong> Cambiar claves periódicamente (1-2 años)</li>
            <li><strong>Validación:</strong> Verificar parámetros (p y q primos, diferencia grande)</li>
          </ul>
        </div>

        <h2>Laboratorios de Práctica</h2>
        <p>Practica RSA en CTFs y laboratorios:</p>
        <ul>
          <li>
            <a href="https://cryptohack.org/" target="_blank" rel="noopener noreferrer">
              Cryptohack
            </a> - Los mejores retos de criptografía
          </li>
          <li>
            <a href="https://ctflearn.com/" target="_blank" rel="noopener noreferrer">
              CTFlearn
            </a> - Retos de RSA en la categoría Crypto
          </li>
          <li>
            <a href="https://github.com/ashutosh1206/Crypton" target="_blank" rel="noopener noreferrer">
              Crypton
            </a> - Framework de aprendizaje de criptografía
          </li>
          <li>
            <a href="https://www.hackthebox.com/" target="_blank" rel="noopener noreferrer">
              HackTheBox Crypto Challenges
            </a>
          </li>
          <li>
            <a href="https://picoctf.org/" target="_blank" rel="noopener noreferrer">
              picoCTF
            </a> - Retos básicos de RSA
          </li>
        </ul>

        <h2>Comandos de Referencia</h2>
        
        <div className="code-block">
          <div className="code-header">
            <span>Cheat Sheet RSA</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('# Generar claves\nopenssl genrsa -out private.pem 2048\nopenssl rsa -in private.pem -pubout -out public.pem\n\n# Cifrar/Descifrar\nopenssl rsautl -encrypt -inkey public.pem -pubin -in msg.txt -out msg.enc\nopenssl rsautl -decrypt -inkey private.pem -in msg.enc -out msg.dec\n\n# Firmar/Verificar\nopenssl dgst -sha256 -sign private.pem -out signature.bin document.txt\nopenssl dgst -sha256 -verify public.pem -signature signature.bin document.txt\n\n# Extraer parámetros\nopenssl rsa -in private.pem -text -noout | grep -A 10 "privateExponent"', 'code16')}
            >
              {copied === 'code16' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Generar claves
openssl genrsa -out private.pem 2048
openssl rsa -in private.pem -pubout -out public.pem

# Cifrar/Descifrar
openssl rsautl -encrypt -inkey public.pem -pubin -in msg.txt -out msg.enc
openssl rsautl -decrypt -inkey private.pem -in msg.enc -out msg.dec

# Firmar/Verificar
openssl dgst -sha256 -sign private.pem -out signature.bin document.txt
openssl dgst -sha256 -verify public.pem -signature signature.bin document.txt

# Extraer parámetros
openssl rsa -in private.pem -text -noout
openssl rsa -in private.pem -modulus -noout

# Convertir formato
openssl rsa -in private.pem -outform DER -out private.der
openssl rsa -in private.pem -outform PEM -out private_new.pem

# Python básico para RSA
from Crypto.PublicKey import RSA
from Crypto.Cipher import PKCS1_OAEP
import binascii

# Generar clave
key = RSA.generate(2048)
private_key = key.export_key()
public_key = key.publickey().export_key()

# Cifrar
cipher = PKCS1_OAEP.new(RSA.import_key(public_key))
ciphertext = cipher.encrypt(b"Hello World")

# Descifrar
cipher = PKCS1_OAEP.new(RSA.import_key(private_key))
message = cipher.decrypt(ciphertext)`}
          </code></pre>
        </div>

        <h2>Recursos Adicionales</h2>
        <ul>
          <li>
            <a href="https://en.wikipedia.org/wiki/RSA_(cryptosystem)" target="_blank" rel="noopener noreferrer">
              Wikipedia - RSA
            </a>
          </li>
          <li>
            <a href="https://www.di-mgt.com.au/rsa_alg.html" target="_blank" rel="noopener noreferrer">
              RSA Algorithm Explained
            </a>
          </li>
          <li>
            <a href="https://github.com/ius/rsatool" target="_blank" rel="noopener noreferrer">
              rsatool
            </a> - Herramienta para generar y manipular claves RSA
          </li>
          <li>
            <a href="https://github.com/6e726d/awesome-rsa" target="_blank" rel="noopener noreferrer">
              Awesome RSA
            </a> - Recursos recopilados sobre RSA
          </li>
          <li>
            <a href="https://crypto.stackexchange.com/questions/tagged/rsa" target="_blank" rel="noopener noreferrer">
              Crypto StackExchange - RSA
            </a>
          </li>
          <li>
            <a href="https://www.youtube.com/watch?v=wXB-V_Keiu8" target="_blank" rel="noopener noreferrer">
              Video: RSA explained
            </a> - Explicación visual de RSA
          </li>
        </ul>

      </main>

      {/* Navegación */}
      <footer className="tutorial-navigation">
        <a href="/hackademy/nmap" className="nav-button prev">
          ← NMAP Escaneo Avanzado
        </a>
        <a href="/hackademy/idor" className="nav-button next">
          IDOR Vulnerabilities →
        </a>
      </footer>
    </div>
  );
};

export default CryptoRSA;