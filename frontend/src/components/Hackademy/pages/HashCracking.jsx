// frontend/src/components/Hackademy/pages/HashCracking.jsx
import React, { useState } from 'react';
import './pages.css';

const HashCracking = () => {
  const [copied, setCopied] = useState('');

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <div className="tutorial-page">
      <header className="tutorial-header">
        <div className="breadcrumb">
          <a href="/hackademy">Hackademy</a> &gt; Crypto &gt; Hash Cracking
        </div>
        <h1 className="tutorial-title">Hash Cracking con John the Ripper</h1>
        <p className="tutorial-subtitle">
          Técnicas para romper hashes MD5, SHA1, bcrypt y más usando John y Hashcat
        </p>
        <div className="tutorial-meta">
          <span>🕒 15 min lectura</span>
          <span>👤 @y3rm4n</span>
          <span>🏷️ Criptografía, Password Cracking, Pentesting</span>
        </div>
      </header>

      <main className="tutorial-content">
        
        <div className="note-box">
          <strong>🔐 Hash Cracking:</strong> 
          Proceso de recuperar la contraseña original a partir de su hash. 
          Esencial en pentesting cuando encuentras bases de datos con hashes de passwords.
        </div>

        <h2>Identificando Tipos de Hash</h2>

        <div className="code-block">
          <div className="code-header">
            <span>Identificar hash con hash-identifier</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('hash-identifier\nhashid -j 5f4dcc3b5aa765d61d8327deb882cf99', 'code1')}
            >
              {copied === 'code1' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Usar hash-identifier (Kali)
hash-identifier

# O hashid (más moderno)
hashid 5f4dcc3b5aa765d61d8327deb882cf99

# Ejemplos comunes:
MD5:    5f4dcc3b5aa765d61d8327deb882cf99
SHA1:   5baa61e4c9b93f3f0682250b6cf8331b7ee68fd8
SHA256: 5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8
NTLM:   8846f7eaee8fb117ad06bdd830b7586c

# MySQL hashes:
*2470C0C06DEE42FD1618BB99005ADCA2EC9D1E19

# WordPress (phpass):
$P$984478476IagS59wHZvyQMArzfx58u.`}
          </code></pre>
        </div>

        <h2>John the Ripper Básico</h2>

        <h3>1. Modos de Ataque</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Comandos esenciales de John</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('john --format=raw-md5 hashes.txt\njohn --wordlist=rockyou.txt hashes.txt', 'code2')}
            >
              {copied === 'code2' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Formato básico
john [OPCIONES] [ARCHIVO_HASHES]

# 1. DICTIONARY ATTACK (wordlist)
john --wordlist=/usr/share/wordlists/rockyou.txt hashes.txt

# 2. BRUTE FORCE (incremental)
john --incremental hashes.txt

# 3. SINGLE CRACK (usando info del username)
john --single hashes.txt

# 4. Especificar formato
john --format=raw-md5 hashes.txt
john --format=raw-sha256 hashes.txt
john --format=nt hashes.txt

# 5. Mostrar passwords crackeados
john --show hashes.txt

# 6. Continuar sesión anterior
john --restore`}
          </code></pre>
        </div>

        <h3>2. Formatos Comunes</h3>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Hash Type</th>
                <th>John Format</th>
                <th>Ejemplo</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>MD5</strong></td>
                <td>raw-md5</td>
                <td>5f4dcc3b5aa765d61d8327deb882cf99</td>
              </tr>
              <tr>
                <td><strong>SHA1</strong></td>
                <td>raw-sha1</td>
                <td>5baa61e4c9b93f3f0682250b6cf8331b7ee68fd8</td>
              </tr>
              <tr>
                <td><strong>SHA256</strong></td>
                <td>raw-sha256</td>
                <td>5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8</td>
              </tr>
              <tr>
                <td><strong>NTLM</strong></td>
                <td>nt</td>
                <td>8846f7eaee8fb117ad06bdd830b7586c</td>
              </tr>
              <tr>
                <td><strong>bcrypt</strong></td>
                <td>bcrypt</td>
                <td>$2a$05$LhayLxezLhK1LhWvKxCyLOj0j1u.Kj0jZ0pEmm134uzrQlFvQJLF6</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Hashcat - Más Potente</h2>

        <div className="code-block">
          <div className="code-header">
            <span>Hashcat básico</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('hashcat -m 0 -a 0 hash.txt rockyou.txt', 'code3')}
            >
              {copied === 'code3' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
<pre><code>
{`# Sintaxis básica:
hashcat -m [MODE] -a [ATTACK] hash.txt wordlist.txt

# Modos comunes (-m):
0  = MD5
100 = SHA1
1400 = SHA256
1000 = NTLM
3200 = bcrypt

# Tipos de ataque (-a):
0 = Straight (wordlist)
1 = Combination
3 = Brute-force
6 = Hybrid (wordlist + mask)

# Ejemplos:
# MD5 con rockyou.txt
hashcat -m 0 -a 0 hash.txt /usr/share/wordlists/rockyou.txt

# NTLM brute force
hashcat -m 1000 -a 3 hash.txt ?l?l?l?l?l?l

# Ver resultados
hashcat --show hash.txt

# Usar reglas
hashcat -m 0 -a 0 hash.txt wordlist.txt -r /usr/share/hashcat/rules/best64.rule`}
</code></pre>
        </div>

        <h2>Cracking Hashes Específicos</h2>

        <h3>1. Hashes de Linux (/etc/shadow)</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Cracking shadow hashes</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('unshadow passwd.txt shadow.txt > hashes.txt\njohn --format=sha512crypt hashes.txt', 'code4')}
            >
              {copied === 'code4' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# 1. Combinar passwd y shadow
unshadow passwd.txt shadow.txt > linux_hashes.txt

# 2. Identificar tipo (usualmente sha512crypt o md5crypt)
# Ejemplo shadow line:
root:$6$salt$hash:...

# $1$ = MD5
# $5$ = SHA256
# $6$ = SHA512

# 3. Crackear con John
john --format=sha512crypt linux_hashes.txt

# 4. O con hashcat
hashcat -m 1800 linux_hashes.txt rockyou.txt`}
          </code></pre>
        </div>

        <h3>2. Hashes de Windows</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>NTLM y LM hashes</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('hashcat -m 1000 ntlm_hashes.txt rockyou.txt\nhashcat -m 3000 lm_hashes.txt -a 3 ?l?l?l?l?l?l?l', 'code5')}
            >
              {copied === 'code5' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Formato SAM (Windows)
Administrator:500:aad3b435b51404eeaad3b435b51404ee:8846f7eaee8fb117ad06bdd830b7586c:::

# Primero LM hash (más débil) luego NTLM
# LM hash limitado a 14 chars, case-insensitive

# NTLM cracking
hashcat -m 1000 ntlm_hash.txt rockyou.txt

# LM cracking (más rápido)
hashcat -m 3000 lm_hash.txt -a 3 ?l?l?l?l?l?l?l

# Para hashes extraídos de memoria (Mimikatz)
# DCC2 (Domain Cached Credentials v2)
hashcat -m 2100 dcc2_hashes.txt wordlist.txt`}
          </code></pre>
        </div>

        <h2>Wordlists y Rules</h2>

        <div className="tip-box">
          <strong>📚 WORDLISTS RECOMENDADAS:</strong>
          <ul>
            <li><strong>rockyou.txt:</strong> Clásica, ~14 millones passwords</li>
            <li><strong>SecLists:</strong> Colección completa, varias categorías</li>
            <li><strong>crackstation.txt:</strong> ~1.5 billones, pero 15GB</li>
            <li><strong>hashes.org wordlists:</strong> Listas especializadas</li>
            <li><strong>Custom wordlists:</strong> Crear con cewl (site scraping)</li>
          </ul>
        </div>

        <div className="code-block">
          <div className="code-header">
            <span>Crear y usar wordlists</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('cewl https://target.com -w custom.txt\ncrunch 6 8 0123456789 -o numbers.txt', 'code6')}
            >
              {copied === 'code6' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
<pre><code>
{`# 1. CEWL - Crear wordlist de sitio web
cewl https://target.com -w custom_words.txt
cewl https://target.com -m 5 -d 3 -w deep_words.txt

# 2. CRUNCH - Generar combinaciones
crunch 6 8 0123456789 -o numbers.txt       # 6-8 digit numbers
crunch 8 8 abcdefghijklmnopqrstuvwxyz -o alpha.txt

# 3. Usar rules para modificar palabras
# John rules location: /etc/john/john.conf
# Hashcat rules: /usr/share/hashcat/rules/

# Ejemplo con rules:
john --wordlist=wordlist.txt --rules=Single hashes.txt
hashcat -m 0 hash.txt wordlist.txt -r best64.rule

# 4. Combinar wordlists
cat wordlist1.txt wordlist2.txt > combined.txt
sort -u combined.txt > final_wordlist.txt`}
</code></pre>
        </div>

        <h2>Hashcat Masks y Pruebas Rápidas</h2>

        <div className="code-block">
          <div className="code-header">
            <span>Mask attacks eficientes</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('hashcat -m 1000 -a 3 hash.txt ?l?l?l?l?d?d?s\n?l = lowercase, ?u = uppercase, ?d = digit, ?s = special', 'code7')}
            >
              {copied === 'code7' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
<pre><code>
{`# MASK ATTACKS (? = placeholder)
?l = abcdefghijklmnopqrstuvwxyz
?u = ABCDEFGHIJKLMNOPQRSTUVWXYZ  
?d = 0123456789
?s = !"#$%&'()*+,-./:;<=>?@[\\\\]^_\`{|}~
?a = ?l?u?d?s
?b = 0x00 - 0xff

# Ejemplos:
# Passwords de 8 chars: letras+numbers
hashcat -m 0 -a 3 hash.txt ?l?l?l?l?l?l?d?d

# Passwords de 6 chars: cualquier cosa
hashcat -m 0 -a 3 hash.txt ?a?a?a?a?a?a

# Pattern común: LetraMayus + 6letras + 2numeros
hashcat -m 1000 -a 3 hash.txt ?u?l?l?l?l?l?l?d?d

# Fuerza bruta ordenada (más eficiente)
# Primero probar patterns comunes:
1. ?l?l?l?l?l?l?l?l   # 8 lowercase
2. ?u?l?l?l?l?l?l     # Capital + 6 lowercase  
3. ?l?l?l?l?d?d?d?d   # 4 letters + 4 digits`}
</code></pre>
        </div>

        <h2>Ejercicio Práctico</h2>

        <div className="code-block">
          <div className="code-header">
            <span>CTF-style exercise</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('# Hash: 5f4dcc3b5aa765d61d8327deb882cf99\n# Hint: Most common password\njohn --format=raw-md5 --wordlist=rockyou.txt hash.txt', 'code8')}
            >
              {copied === 'code8' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
<pre><code>
{`# EJERCICIO 1: MD5 HASH
Hash: 5f4dcc3b5aa765d61d8327deb882cf99

Solución:
1. Identificar: Es MD5 (32 chars hex)
2. Usar John:
john --format=raw-md5 --wordlist=rockyou.txt hash.txt
3. Resultado: password

# EJERCICIO 2: SHA1 CON SALT
Hash: 2e6f9b0d5885b6010f9167787445617f553a735f
Salt: 123

Solución:
1. Crear archivo: hash:salt
echo "2e6f9b0d5885b6010f9167787445617f553a735f:123" > hash.txt
2. Crackear:
john --format=dynamic='sha1($s.$p)' hash.txt

# EJERCICIO 3: NTLM
Hash: 8846f7eaee8fb117ad06bdd830b7586c

Solución:
hashcat -m 1000 -a 0 hash.txt rockyou.txt
# Resultado: admin123`}
</code></pre>
        </div>

        <div className="note-box">
          <strong>💡 CONSEJOS PARA HASH CRACKING:</strong>
          <ul>
            <li><strong>GPU {'>'} CPU:</strong> Hashcat con GPU es mucho más rápido</li>
            <li><strong>Start simple:</strong> Probar rockyou.txt antes de brute force</li>
            <li><strong>Check hash type:</strong> Siempre identificar correctamente</li>
            <li><strong>Use rules:</strong> Aumenta cobertura sin más wordlists</li>
            <li><strong>Salts matter:</strong> Salted hashes son mucho más difíciles</li>
            <li><strong>Modern hashes:</strong> bcrypt, argon2 son muy lentos de crackear</li>
          </ul>
        </div>

        <h2>Herramientas Adicionales</h2>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Herramienta</th>
                <th>Propósito</th>
                <th>Comando Ejemplo</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>hash-identifier</strong></td>
                <td>Identificar tipo de hash</td>
                <td>hash-identifier</td>
              </tr>
              <tr>
                <td><strong>hashid</strong></td>
                <td>Identificar (moderna)</td>
                <td>hashid HASH_VALUE</td>
              </tr>
              <tr>
                <td><strong>findmyhash</strong></td>
                <td>Buscar en DBs online</td>
                <td>findmyhash MD5 -h HASH</td>
              </tr>
              <tr>
                <td><strong>hasheat-utils</strong></td>
                <td>Utilidades Hashcat</td>
                <td>cap2hccapx capture.cap output.hccapx</td>
              </tr>
              <tr>
                <td><strong>rcrack</strong></td>
                <td>Rainbow tables</td>
                <td>rcrack *.rt -h HASH</td>
              </tr>
            </tbody>
          </table>
        </div>

      </main>

      <footer className="tutorial-navigation">
        <a href="/hackademy/android-reverse" className="nav-button prev">
          ← Android APK Reverse Engineering
        </a>
        <a href="/hackademy/dns-spoofing" className="nav-button next">
          DNS Spoofing y Cache Poisoning →
        </a>
      </footer>
    </div>
  );
};

export default HashCracking;