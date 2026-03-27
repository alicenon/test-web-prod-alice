// frontend/src/components/Hackademy/pages/AndroidReverse.jsx
import React, { useState } from 'react';
import './pages.css';

const AndroidReverse = () => {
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
          <a href="/hackademy">Hackademy</a> &gt; Mobile &gt; Android Reverse
        </div>
        <h1 className="tutorial-title">Android APK Reverse Engineering</h1>
        <p className="tutorial-subtitle">
          Descompilación, análisis estático/dinámico y explotación de aplicaciones móviles Android
        </p>
        <div className="tutorial-meta">
          <span>🕒 28 min lectura</span>
          <span>👤 @y3rm4n</span>
          <span>🏷️ Mobile Security, Reverse Engineering, APK Analysis</span>
        </div>
      </header>

      <main className="tutorial-content">
        
        <div className="warning-box">
          <strong>⚠️ ADVERTENCIA LEGAL:</strong> Este tutorial es solo con fines educativos. 
          Solo analiza aplicaciones de tu propiedad o con permiso explícito del propietario.
        </div>

        {/* INTRODUCCIÓN - MEJORADA */}
        <h2>📱 Introducción a Android Reverse Engineering</h2>
        <p>
          Las aplicaciones Android se distribuyen como archivos <strong>APK (Android Package)</strong>, 
          que son contenedores ZIP con código compilado (DEX), recursos y metadatos. Aunque el código 
          se compila a bytecode Dalvik/ART, puede ser revertido a código Java legible mediante herramientas 
          de decompilación.
        </p>
        <p>
          El reverse engineering en Android tiene múltiples aplicaciones legítimas:
        </p>
        <ul>
          <li><strong>Auditorías de seguridad:</strong> Identificar vulnerabilidades en apps propias</li>
          <li><strong>Análisis de malware:</strong> Entender el comportamiento de apps maliciosas</li>
          <li><strong>Pentesting:</strong> Evaluar la seguridad de aplicaciones en pruebas de penetración</li>
          <li><strong>Estudios de compatibilidad:</strong> Analizar cómo funcionan apps de la competencia</li>
        </ul>

        <div className="note-box">
          <strong>🎯 Objetivos comunes en auditoría de APKs:</strong>
          <ul>
            <li>🔑 Extraer secretos hardcodeados (API keys, tokens, passwords)</li>
            <li>🔓 Bypass de SSL pinning para interceptar tráfico</li>
            <li>📡 Analizar comunicaciones con servidores backend</li>
            <li>🛡️ Evadir protecciones como root detection o emulator checks</li>
            <li>💾 Extraer datos almacenados inseguramente (SharedPreferences, SQLite)</li>
          </ul>
        </div>

        {/* ESTRUCTURA DEL APK */}
        <h2>📦 Estructura de un APK</h2>
        <p>Antes de empezar, es importante entender qué contiene un archivo APK:</p>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Archivo/Directorio</th>
                <th>Descripción</th>
                <th>Interés para auditoría</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>classes.dex</strong></td>
                <td>Bytecode Dalvik/ART (código compilado)</td>
                <td>Alto - contiene la lógica de la app</td>
              </tr>
              <tr>
                <td><strong>AndroidManifest.xml</strong></td>
                <td>Metadatos, permisos, componentes</td>
                <td>Alto - permisos, actividades exportadas</td>
              </tr>
              <tr>
                <td><strong>resources.arsc</strong></td>
                <td>Recursos compilados (strings, layouts)</td>
                <td>Medio - strings pueden contener secretos</td>
              </tr>
              <tr>
                <td><strong>lib/</strong></td>
                <td>Bibliotecas nativas (.so)</td>
                <td>Alto - código en C/C++, ofuscación</td>
              </tr>
              <tr>
                <td><strong>res/</strong></td>
                <td>Recursos sin compilar (XML, imágenes)</td>
                <td>Bajo/Medio - layouts, configuraciones</td>
              </tr>
              <tr>
                <td><strong>META-INF/</strong></td>
                <td>Firmas y certificados</td>
                <td>Bajo - verificación de integridad</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>⚙️ Setup del Entorno de Análisis</h2>

        <div className="code-block">
          <div className="code-header">
            <span>Instalar herramientas esenciales</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy(`# Instalación en Kali/Ubuntu/Debian
sudo apt update
sudo apt install -y apktool jadx adb android-sdk

# Herramientas de análisis dinámico
pip3 install frida-tools objection

# Herramientas adicionales
# MobSF (análisis automático)
docker pull opensecurity/mobile-security-framework-mobsf
docker run -it -p 8000:8000 opensecurity/mobile-security-framework-mobsf

# Verificar instalaciones
apktool --version
jadx --version
frida --version
objection --version`, 'code-setup')}
            >
              {copied === 'code-setup' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Instalación en Kali/Ubuntu/Debian
sudo apt update
sudo apt install -y apktool jadx adb android-sdk

# Herramientas de análisis dinámico
pip3 install frida-tools objection

# Herramientas adicionales
# MobSF (análisis automático)
docker pull opensecurity/mobile-security-framework-mobsf
docker run -it -p 8000:8000 opensecurity/mobile-security-framework-mobsf

# Verificar instalaciones
apktool --version
jadx --version
frida --version
objection --version`}
          </code></pre>
        </div>

        <h2>🔍 Análisis Estático</h2>

        <h3>1. Extracción del APK desde dispositivo</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Obtener APK de una app instalada</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy(`# Listar paquetes instalados
adb shell pm list packages | grep -i nombre

# Obtener ruta del APK
adb shell pm path com.target.app

# Descargar APK al PC
adb pull /data/app/com.target.app/base.apk target.apk`, 'code-extract')}
            >
              {copied === 'code-extract' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Listar paquetes instalados (buscar por nombre)
adb shell pm list packages | grep -i banco

# Obtener ruta del APK
adb shell pm path com.ejemplo.banco

# Descargar APK al PC
adb pull /data/app/com.ejemplo.banco/base.apk banco.apk`}
          </code></pre>
        </div>

        <h3>2. Decompilación con JADX</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Convertir APK a código Java</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy(`# Decompilar a directorio
jadx app.apk -d ./analisis

# GUI interactiva
jadx-gui app.apk

# Con opciones avanzadas
jadx --show-bad-code --deobf app.apk -d ./analisis`, 'code-jadx')}
            >
              {copied === 'code-jadx' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Decompilar a directorio
jadx app.apk -d ./analisis

# GUI interactiva (recomendado para navegación)
jadx-gui app.apk

# Con opciones avanzadas (mejor para código ofuscado)
jadx --show-bad-code --deobf app.apk -d ./analisis

# El resultado será código Java casi original en ./analisis/sources/`}
          </code></pre>
        </div>

        <h3>3. Extracción de recursos con APKTool</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Decodificar APK a formato editable</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy(`# Decodificar APK
apktool d app.apk -o decoded/

# Reconstruir APK después de modificaciones
apktool b decoded/ -o modified.apk

# Firmar APK modificado
keytool -genkey -v -keystore my.keystore -alias myalias -keyalg RSA -keysize 2048 -validity 10000
jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 -keystore my.keystore modified.apk myalias
zipalign -v 4 modified.apk final.apk`, 'code-apktool')}
            >
              {copied === 'code-apktool' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Decodificar APK (obtiene smali y recursos)
apktool d app.apk -o decoded/

# Reconstruir APK después de modificaciones
apktool b decoded/ -o modified.apk

# Firmar APK modificado (necesario para instalar)
keytool -genkey -v -keystore my.keystore -alias myalias -keyalg RSA -keysize 2048 -validity 10000
jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 -keystore my.keystore modified.apk myalias
zipalign -v 4 modified.apk final.apk`}
          </code></pre>
        </div>

        <h2>🔎 Búsqueda de Secretos Hardcodeados</h2>

        <div className="code-block">
          <div className="code-header">
            <span>Comandos grep para encontrar secretos</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy(`# Buscar en código decompilado
grep -r -E "(api[_-]?key|secret|token|password|auth)" analysis/sources/

# Patrones específicos por servicio
grep -r -E "AKIA[0-9A-Z]{16}" analysis/          # AWS Keys
grep -r -E "sk_live_[a-zA-Z0-9]{24}" analysis/   # Stripe Live
grep -r -E "sk_test_[a-zA-Z0-9]{24}" analysis/   # Stripe Test
grep -r -E "-----BEGIN RSA PRIVATE KEY-----" analysis/  # Private keys
grep -r -E "[a-zA-Z0-9_-]{32,}" analysis/        # Tokens largos

# URLs y endpoints
grep -r -E "https?://[a-zA-Z0-9.-]+" analysis/

# Emails
grep -r -E "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}" analysis/`, 'code-secrets')}
            >
              {copied === 'code-secrets' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Buscar en código decompilado
grep -r -E "(api[_-]?key|secret|token|password|auth)" analysis/sources/

# Patrones específicos por servicio
grep -r -E "AKIA[0-9A-Z]{16}" analysis/          # AWS Keys
grep -r -E "sk_live_[a-zA-Z0-9]{24}" analysis/   # Stripe Live
grep -r -E "sk_test_[a-zA-Z0-9]{24}" analysis/   # Stripe Test
grep -r -E "-----BEGIN RSA PRIVATE KEY-----" analysis/  # Private keys
grep -r -E "[a-zA-Z0-9_-]{32,}" analysis/        # Tokens largos

# URLs y endpoints
grep -r -E "https?://[a-zA-Z0-9.-]+" analysis/

# Emails
grep -r -E "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}" analysis/`}
          </code></pre>
        </div>

        <h2>📋 Análisis de AndroidManifest.xml</h2>
        <p>El manifest contiene configuración crítica de seguridad:</p>

        <div className="code-block">
          <div className="code-header">
            <span>Extraer información del manifest</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy(`# Ver permisos
grep -r "uses-permission" AndroidManifest.xml

# Ver actividades exportadas
grep -r "android:exported" AndroidManifest.xml

# Ver configuración de seguridad
grep -r "android:usesCleartextTraffic" AndroidManifest.xml
grep -r "android:allowBackup" AndroidManifest.xml
grep -r "android:debuggable" AndroidManifest.xml`, 'code-manifest')}
            >
              {copied === 'code-manifest' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Ver permisos solicitados
grep -r "uses-permission" AndroidManifest.xml

# Ver actividades exportadas (potencialmente vulnerables)
grep -r "android:exported" AndroidManifest.xml

# Ver configuración de seguridad crítica
grep -r "android:usesCleartextTraffic" AndroidManifest.xml
grep -r "android:allowBackup" AndroidManifest.xml
grep -r "android:debuggable" AndroidManifest.xml`}
          </code></pre>
        </div>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Atributo</th>
                <th>Riesgo</th>
                <th>Recomendación</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>android:debuggable="true"</strong></td>
                <td>🔴 Alto</td>
                <td>Debe ser false en producción</td>
              </tr>
              <tr>
                <td><strong>android:allowBackup="true"</strong></td>
                <td>🟡 Medio</td>
                <td>Permite extraer datos con adb backup</td>
              </tr>
              <tr>
                <td><strong>android:usesCleartextTraffic="true"</strong></td>
                <td>🔴 Alto</td>
                <td>Permite HTTP sin cifrar</td>
              </tr>
              <tr>
                <td><strong>android:exported="true"</strong></td>
                <td>🟡 Medio/Alto</td>
                <td>Actividades expuestas a otras apps</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>⚡ Análisis Dinámico con Frida</h2>

        <h3>Configuración de Frida en Android</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Instalar y ejecutar frida-server</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy(`# Descargar frida-server para tu arquitectura
# https://github.com/frida/frida/releases
# Ver arquitectura:
adb shell getprop ro.product.cpu.abi

# Subir al dispositivo
adb push frida-server /data/local/tmp/
adb shell chmod 755 /data/local/tmp/frida-server

# Ejecutar (requiere root)
adb shell su -c "/data/local/tmp/frida-server &"

# Verificar conexión
frida-ps -U`, 'code-frida-setup')}
            >
              {copied === 'code-frida-setup' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Descargar frida-server para tu arquitectura
# https://github.com/frida/frida/releases
# Ver arquitectura:
adb shell getprop ro.product.cpu.abi

# Subir al dispositivo
adb push frida-server /data/local/tmp/
adb shell chmod 755 /data/local/tmp/frida-server

# Ejecutar (requiere root)
adb shell su -c "/data/local/tmp/frida-server &"

# Verificar conexión
frida-ps -U`}
          </code></pre>
        </div>

        <h3>Scripts básicos de Frida</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Hook de funciones de cifrado</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy(`// crypto_hook.js
Java.perform(function() {
    console.log("[*] Hooking crypto functions...");
    
    var Cipher = Java.use("javax.crypto.Cipher");
    
    Cipher.getInstance.overload('java.lang.String').implementation = function(algorithm) {
        console.log("[Cipher] getInstance: " + algorithm);
        return this.getInstance(algorithm);
    };
    
    Cipher.init.overload('int', 'java.security.Key').implementation = function(mode, key) {
        console.log("[Cipher] init - mode: " + mode + ", key: " + key);
        this.init(mode, key);
    };
    
    Cipher.doFinal.overload('[B').implementation = function(input) {
        console.log("[Cipher] doFinal input length: " + input.length);
        var result = this.doFinal(input);
        console.log("[Cipher] doFinal result: " + bytesToHex(result));
        return result;
    };
});

function bytesToHex(bytes) {
    var hex = [];
    for (var i = 0; i < bytes.length; i++) {
        hex.push((bytes[i] >>> 4).toString(16));
        hex.push((bytes[i] & 0xF).toString(16));
    }
    return hex.join('');
}`, 'code-frida-crypto')}
            >
              {copied === 'code-frida-crypto' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`// crypto_hook.js
Java.perform(function() {
    console.log("[*] Hooking crypto functions...");
    
    var Cipher = Java.use("javax.crypto.Cipher");
    
    Cipher.getInstance.overload('java.lang.String').implementation = function(algorithm) {
        console.log("[Cipher] getInstance: " + algorithm);
        return this.getInstance(algorithm);
    };
    
    Cipher.init.overload('int', 'java.security.Key').implementation = function(mode, key) {
        console.log("[Cipher] init - mode: " + mode + ", key: " + key);
        this.init(mode, key);
    };
    
    Cipher.doFinal.overload('[B').implementation = function(input) {
        console.log("[Cipher] doFinal input length: " + input.length);
        var result = this.doFinal(input);
        console.log("[Cipher] doFinal result: " + bytesToHex(result));
        return result;
    };
});

function bytesToHex(bytes) {
    var hex = [];
    for (var i = 0; i < bytes.length; i++) {
        hex.push((bytes[i] >>> 4).toString(16));
        hex.push((bytes[i] & 0xF).toString(16));
    }
    return hex.join('');
}

# Ejecutar:
frida -U -f com.target.app -l crypto_hook.js`}
          </code></pre>
        </div>

        <div className="code-block">
          <div className="code-header">
            <span>Hook de SharedPreferences</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy(`// shared_prefs_hook.js
Java.perform(function() {
    console.log("[*] Hooking SharedPreferences...");
    
    var SharedPreferences = Java.use("android.content.SharedPreferences");
    var Editor = Java.use("android.content.SharedPreferences$Editor");
    
    // Hook getString (lectura)
    SharedPreferences.getString.implementation = function(key, defValue) {
        console.log("[SharedPreferences] GET: " + key + " = " + this.getString(key, defValue));
        return this.getString(key, defValue);
    };
    
    // Hook putString (escritura)
    Editor.putString.implementation = function(key, value) {
        console.log("[SharedPreferences] PUT: " + key + " = " + value);
        return this.putString(key, value);
    };
    
    // Hook commit/apply
    Editor.commit.implementation = function() {
        console.log("[SharedPreferences] COMMIT");
        return this.commit();
    };
});`, 'code-frida-prefs')}
            >
              {copied === 'code-frida-prefs' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`// shared_prefs_hook.js
Java.perform(function() {
    console.log("[*] Hooking SharedPreferences...");
    
    var SharedPreferences = Java.use("android.content.SharedPreferences");
    var Editor = Java.use("android.content.SharedPreferences$Editor");
    
    // Hook getString (lectura)
    SharedPreferences.getString.implementation = function(key, defValue) {
        console.log("[SharedPreferences] GET: " + key + " = " + this.getString(key, defValue));
        return this.getString(key, defValue);
    };
    
    // Hook putString (escritura)
    Editor.putString.implementation = function(key, value) {
        console.log("[SharedPreferences] PUT: " + key + " = " + value);
        return this.putString(key, value);
    };
    
    // Hook commit/apply
    Editor.commit.implementation = function() {
        console.log("[SharedPreferences] COMMIT");
        return this.commit();
    };
});

# Ejecutar:
frida -U -f com.target.app -l shared_prefs_hook.js`}
          </code></pre>
        </div>

        <h2>🛡️ Bypass de SSL Pinning</h2>

        <div className="code-block">
          <div className="code-header">
            <span>Métodos para bypass SSL pinning</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy(`# 1. Usar Objection (recomendado para empezar)
objection -g com.target.app explore
android sslpinning disable

# 2. Script universal de Frida
frida -U -f com.target.app -l universal-ssl-bypass.js

# 3. Modificar Network Security Config en APK
# Añadir al archivo res/xml/network_security_config.xml:
# <domain-config>
#   <domain includeSubdomains="true">api.target.com</domain>
#   <trust-anchors>
#     <certificates src="user" />
#   </trust-anchors>
# </domain-config>

# 4. Parchear APK automáticamente con apk-mitm
npm install -g apk-mitm
apk-mitm app.apk`, 'code-ssl')}
            >
              {copied === 'code-ssl' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# 1. Usar Objection (recomendado para empezar)
objection -g com.target.app explore
android sslpinning disable

# 2. Script universal de Frida (descargar de GitHub)
frida -U -f com.target.app -l universal-ssl-bypass.js

# 3. Modificar Network Security Config en APK
# Añadir al archivo res/xml/network_security_config.xml:
# <domain-config>
#   <domain includeSubdomains="true">api.target.com</domain>
#   <trust-anchors>
#     <certificates src="user" />
#   </trust-anchors>
# </domain-config>

# 4. Parchear APK automáticamente con apk-mitm
npm install -g apk-mitm
apk-mitm app.apk`}
          </code></pre>
        </div>

        <h2>📊 Flujo de Trabajo Completo</h2>

        <div className="note-box">
          <strong>🔄 Metodología de análisis:</strong>
          <ol style={{ marginTop: '0.5rem' }}>
            <li><strong>Reconocimiento:</strong> Obtener APK, analizar permisos en manifest</li>
            <li><strong>Análisis estático:</strong> Decompilar con JADX, buscar secretos, entender lógica</li>
            <li><strong>Preparación dinámica:</strong> Bypass SSL pinning, configurar proxy (Burp)</li>
            <li><strong>Análisis dinámico:</strong> Interceptar tráfico, hookear funciones con Frida</li>
            <li><strong>Post-explotación:</strong> Extraer datos, modificar comportamiento, documentar hallazgos</li>
          </ol>
        </div>

        <div className="code-block">
          <div className="code-header">
            <span>Script de análisis automatizado</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy(`#!/bin/bash
# android_analyzer.sh
APK=$1
NAME=$(basename $APK .apk)

echo "[+] Creando directorios"
mkdir -p $NAME/{jadx,apktool,secrets}

echo "[+] Decompilando con jadx"
jadx $APK -d $NAME/jadx/ 2>/dev/null

echo "[+] Decodificando con apktool"
apktool d $APK -o $NAME/apktool/ 2>/dev/null

echo "[+] Buscando secretos"
grep -r -E "(api[_-]?key|secret|token|password|auth)" $NAME/jadx/ > $NAME/secrets/secrets.txt
grep -r -E "https?://" $NAME/jadx/ > $NAME/secrets/urls.txt

echo "[+] Analizando manifest"
cat $NAME/apktool/AndroidManifest.xml | grep -E "debuggable|allowBackup|usesCleartextTraffic|exported" > $NAME/secrets/manifest_flags.txt

echo "[+] Análisis completado. Revisa el directorio $NAME/"`, 'code-workflow')}
            >
              {copied === 'code-workflow' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`#!/bin/bash
# android_analyzer.sh - Script básico de análisis
APK=$1
NAME=$(basename $APK .apk)

echo "[+] Creando directorios"
mkdir -p $NAME/{jadx,apktool,secrets}

echo "[+] Decompilando con jadx"
jadx $APK -d $NAME/jadx/ 2>/dev/null

echo "[+] Decodificando con apktool"
apktool d $APK -o $NAME/apktool/ 2>/dev/null

echo "[+] Buscando secretos"
grep -r -E "(api[_-]?key|secret|token|password|auth)" $NAME/jadx/ > $NAME/secrets/secrets.txt
grep -r -E "https?://" $NAME/jadx/ > $NAME/secrets/urls.txt

echo "[+] Analizando manifest"
cat $NAME/apktool/AndroidManifest.xml | grep -E "debuggable|allowBackup|usesCleartextTraffic|exported" > $NAME/secrets/manifest_flags.txt

echo "[+] Análisis completado. Revisa el directorio $NAME/"`}
          </code></pre>
        </div>

        <h2>📚 Apps Vulnerables para Practicar</h2>

        <div className="tip-box">
          <strong>🎯 Laboratorios recomendados:</strong>
          <ul>
            <li><strong><a href="https://github.com/optiv/InsecureShop" target="_blank">InsecureShop</a>:</strong> App vulnerable con múltiples flaws, ideal para empezar</li>
            <li><strong><a href="https://github.com/rewanth1997/Damn-Vulnerable-Bank" target="_blank">Damn Vulnerable Bank</a>:</strong> Simula app bancaria con vulnerabilidades reales</li>
            <li><strong><a href="https://github.com/OWASP/owasp-mstg/tree/master/Crackmes" target="_blank">OWASP MSTG Crackmes</a>:</strong> Retos del Mobile Security Testing Guide</li>
            <li><strong><a href="https://github.com/oversecured/ovaa" target="_blank">OVAA</a>:</strong> Oversecured Vulnerable Android App</li>
          </ul>
        </div>

        <h2>🛠️ Herramientas Recomendadas</h2>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Categoría</th>
                <th>Herramienta</th>
                <th>Uso principal</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td rowspan="2"><strong>Decompilación</strong></td>
                <td>JADX</td>
                <td>APK → Java source code</td>
              </tr>
              <tr>
                <td>Bytecode Viewer</td>
                <td>Múltiples decompiladores en uno</td>
              </tr>
              <tr>
                <td rowspan="2"><strong>Análisis dinámico</strong></td>
                <td>Frida</td>
                <td>Hooking y modificación en runtime</td>
              </tr>
              <tr>
                <td>Objection</td>
                <td>Exploración runtime basada en Frida</td>
              </tr>
              <tr>
                <td rowspan="2"><strong>Tráfico</strong></td>
                <td>Burp Suite</td>
                <td>Proxy HTTP/HTTPS con certificado</td>
              </tr>
              <tr>
                <td>mitmproxy</td>
                <td>Proxy CLI para automatización</td>
              </tr>
              <tr>
                <td rowspan="2"><strong>Análisis automático</strong></td>
                <td>MobSF</td>
                <td>Framework todo-en-uno</td>
              </tr>
              <tr>
                <td>QARK</td>
                <td>Quick Android Review Kit</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="note-box">
          <strong>💡 Consejos profesionales:</strong>
          <ul>
            <li><strong>Empieza simple:</strong> Practica con apps vulnerables antes de analizar apps reales</li>
            <li><strong>Documenta todo:</strong> Mantén un registro de técnicas que funcionan y payloads útiles</li>
            <li><strong>Automatiza:</strong> Crea scripts para tareas repetitivas (extracción de APKs, búsqueda de secretos)</li>
            <li><strong>Únete a la comunidad:</strong> OWASP Mobile Security Project, r/netsec, r/ReverseEngineering</li>
            <li><strong>Mantente actualizado:</strong> Android security evoluciona constantemente</li>
          </ul>
        </div>

        <h2>📖 Recursos Adicionales</h2>

        <ul>
          <li>
            <a href="https://mobile-security.gitbook.io/mobile-security-testing-guide/" target="_blank">
              OWASP Mobile Security Testing Guide (MSTG)
            </a> - La biblia del mobile security testing
          </li>
          <li>
            <a href="https://github.com/ashishb/android-security-awesome" target="_blank">
              Android Security Awesome
            </a> - Lista curada de herramientas y recursos
          </li>
          <li>
            <a href="https://frida.re/docs/home/" target="_blank">
              Frida Documentation
            </a> - Documentación oficial de Frida
          </li>
          <li>
            <a href="https://codeshare.frida.re/" target="_blank">
              Frida CodeShare
            </a> - Scripts compartidos por la comunidad
          </li>
          <li>
            <a href="https://github.com/ sensepost/objection" target="_blank">
              Objection
            </a> - Runtime mobile exploration
          </li>
        </ul>

      </main>

      <footer className="tutorial-navigation">
        <a href="/hackademy/owasp-top10" className="nav-button prev">
          ← OWASP Top 10 2024
        </a>
        <a href="/hackademy/hash-cracking" className="nav-button next">
          Hash Cracking con John the Ripper →
        </a>
      </footer>
    </div>
  );
};

export default AndroidReverse;