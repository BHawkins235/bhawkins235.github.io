const input = document.getElementById('terminal-input');
const output = document.getElementById('terminal-output');
const screen = document.getElementById('screen');
const content = document.getElementById('content');
const inputMeasure = document.getElementById('terminal-input-measure');
const stage = document.getElementById('macintosh-stage');
const macintoshScreen = document.getElementById('macintosh-screen');
const macintoshArt = stage.querySelector('.macintosh-art');
const terminalView = document.getElementById('terminal-view');
const terminalClose = document.getElementById('terminal-close');
const ascii_art = String.raw`
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%+=------::::*@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@#::::::::::::+@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@*+=-:-::::::..:+**###@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%=--::::--:::::-::::-:::::--*%@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@*=-::::::::::::::::::::::::::=%@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@=--------:::::::::-:::::::--::#@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@+--------::::::::::.:.:::..:::::::::::-::----++=--:::::::*@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@+--------::::::::-==-+=-::::::::::----------==::::::::::::*@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@*--------::::..:::::::::::::::::::::::------=::::::::::::::*@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@*--------:::...::::::::::::::::::::::::::::--::::-===-:::::-%@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@*====----:...::........::::::::::::::::::-::-==-==----=*%@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@=-=+::::::--:------:.......::...........::::::::::::-%@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%::-::::::----:.......::::::-::::::::::::::::::-:::-*@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@#=-::::::::::......=+*****+*++==+=--:--+=::::::::-#@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%####*+==--:::::::=######*****###########*+=-::::::--=%@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@%%%%%%##########%%################*=--::---+########%%%###+=====+#@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@%###%#####**###%%%%%%%%%%%%%%%%%###*****####**#@@@%%%%%%%%%%#=::=+==+@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@######%#####*###########%%%%%%%#%%%%%##**######*%@%%%%%%%%%%%%---=+**==%@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@############*###################%%%%%%%#####*#####@@%%%%%%%%%%%=--+=*#+=+@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@######*####*+*###################%%%%%%##########*#%%%%%%%%%%%%+%*+=**+=+@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@%****#**##**+*+*#############*#####%##############**+*####%%%%%#++=+++***@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@#*******#*+++++*##*##########*****###*####*********++=*###%%%%%#=--+*++*@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@******%@@@@@@@@@@@%#*+++*********###*#%##*********++=-+####%%###****+#@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@#****#@@@@@@@@@@@@@@@@*+==%%***####***###**++++++++--=**###%##*+---::+@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@*****@@@@@@@@@@@@@@@@@@@@@%***##**%@@#======%@@@@+=====%#:::::=-:.::::@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@%****@@@@@@@@@@@@@@@@@@@@@@**###+=%@@@@+====+@@@@@@====+@@=:.:::::..:::@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@****%@@@@@@@@@@@@@@@@@@@@@**##*+:=@@@@@@+===%@@@@@@@@@@@@@#:::::::..::%@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@%*#**@@@@@@@@@@@@@@@@@@@@@#*##**+=+@@@@@@@@@@@@@@@@@@@@@@@@*=-:::--=+#@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@#**-+%@@@@@@@@@@@@@@@@@@@####*%@++++@@@@@@@@@@@@@@@@@@@@@@%+*#:-%@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@##+=*@@@@@@@@@@@@@@@@@@@###*==@@@*+++%@@@@@@@@@@@@@@@@@@@@#*#=-+@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@###**@@@@@@@@@@@@@@@@@@@*##:-#@@@@%***#@@@@@@@@@@@@@@@@@@@%*#**#@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@#*##%@@@@@@@@@@@@@@@@@@*%++*%@@@@@@##**@@@@@@@@@@@@@@@@@@@%**##@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@%####@@@@@@@@@@@@@@@@@#####@@@@@@@@%###@@@@@@@@@@@@@@@@@@@@####%@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@#####@@@@@@@@@@@@@@@@%###%@@@@@@@@@##*@@@@@@@@@@@@@@@@@@@@#####@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@%####%@@@@@@@@@@@@@@@%###%@@@@@@@@%###@@@@@@@@@@@@@@@@@@@@%####%@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@%####@@@@@@@@@@@@@@@#%%##@@@@@@@@###%@@@@@@@@@@@@@@@@@@@@@%%##%@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@%%##@@@@@@@@@@@@@@@%%%##@@@@@@@%*#*%@@@@@@@@@@@@@@@@@@@@@%%##@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@%%#%@@@@@@@@@@@@@@@%%%##@@@@@@%****@@@@@@@@@@@@@@@@@@@@@@%%##@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@#%#%@@@@@@@@@@@@@@@%%%##@@@@@#+**+*@@@@@@@@@@@@@@@@@@@@@@%%##@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@%#%##@@@@@@@@@@@@@@@%%%#%@@@@+:::.:@@@@@@@@@@@@@@@@@@@@@@@#%#%@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@##%##@@@@@@@@@@@@@@@%%%#@@@@@%###@@@@@@@@@@@@@@@@@@@@@@@@%#%#@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@###*==@@@@@@@@@@@@@@@%%%#@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%#%%#@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@-::::-@@@@@@@@@@@@@@@@#%#%@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@#*###%@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@%##@@@@@@@@@@@@@@@@@@#%%#@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@#####*@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@#%%##@@@@@@@@@@@@@@@@@@@@@@@@@@@@@#::::::%@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%#%%##%@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%+==+%@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@*##%#*#@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@=:::::-@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%#*#%@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@`.trim();

function resizeAsciiArt() {
    const styles = window.getComputedStyle(content);
    const availableWidth = content.clientWidth
        - parseFloat(styles.paddingLeft)
        - parseFloat(styles.paddingRight);
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    if (!context || availableWidth <= 0) {
        return;
    }

    const baseFontSize = 16;
    context.font = `${baseFontSize}px monospace`;
    const widestLine = Math.max(...ascii_art.split('\n').map(line => context.measureText(line).width));
    const fontSize = Math.min(baseFontSize, availableWidth * baseFontSize / widestLine);

    output.querySelectorAll('.ascii-art').forEach(art => {
        art.style.fontSize = `${fontSize}px`;
    });
}

function appendAsciiArt(art) {
    const element = document.createElement('pre');
    element.className = 'ascii-art';
    element.textContent = art;
    output.appendChild(element);
    resizeAsciiArt();
    content.scrollTop = content.scrollHeight;
}

window.addEventListener('resize', resizeAsciiArt);

function resizeInput() {
    inputMeasure.textContent = input.value || ' ';
    input.style.width = `${Math.max(1, inputMeasure.getBoundingClientRect().width)}px`;
}

function appendLine(text) {
    const line = document.createElement('div');
    line.textContent = text;
    output.appendChild(line);
    content.scrollTop = content.scrollHeight;
}

input.addEventListener('input', resizeInput);
resizeInput();

input.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') {
        return;
    }

    //Commands :)
    const command = input.value.trim();

    if (command.toLowerCase() === 'clear') {
        output.replaceChildren();
        input.value = '';
        resizeInput();
        return;
    }
    if (command.toLowerCase() === 'help') {
        const helpText = [
    'Available commands:',
    '- help: Show this help message',
    '- clear: Clear the terminal output',
    '- whoami: Display information about me',
    '- projects: Display information about my projects',
    '- current: Display information about my current activities'
].join('\n');

        appendLine(helpText);
        input.value = '';
        resizeInput();
        return;
    }
    if (command.toLowerCase() === 'whoami') {
        const whoamiText = [
            'Name: Blake',
            'Occupation: Student Security Researcher',
            'Location: West Virginia, USA',
            'GitHub: https://github.com/bhawkins235',
            'Linkedin: https://www.linkedin.com/in/blake-hawkins-12409742b'
        ].join('\n');

        appendLine(whoamiText);
        input.value = '';
        resizeInput();
        return;
    }
    if (command.toLowerCase() === 'projects') {
        const projectsText = [
            'Projects:',
            '------ \nPACK3T, a AI network traffic analysis tool: A tool that uses AI to analyze network traffic and detect anomalies.',
            '------ \nPhisherman, A google chrome extension that detects \tphishing emails and warns the user',
            '------ \nGlassfrog, a file integrity checker that uses their hash to cross reference with a database of known hashes to detect malicious files',
        ].join('\n');

        appendLine(projectsText);
        input.value = '';
        resizeInput();
        return;
    }
    if (command.toLowerCase() === 'current') {
        const currentIntro = [
            'Current Activities:',
            '------ \nPenetration Testing: both passive and active testing on Unitree\'s G02 robot dog, and other devices.',
        ].join('\n');
        const remainingActivities = [
            '------ \nLearning about BLE and Wi-fi signatures and how to detect and track them',
            '------ \nLearning about uncencored AI models and how to use them for security research',
            '------ \nHomelabbing and learning about networking and security in a home lab environment',
        ].join('\n');

        appendLine(currentIntro);
        appendAsciiArt(ascii_art);
        appendLine(remainingActivities);
        input.value = '';
        resizeInput();
        return;
    }
    if (command.toLowerCase() === 'sudo -l') {
        const sudoText = [
            'This is not a pwnable system. You do not have permission to run any commands as root.',
            '----------------------------------------\nThis incident will be reported.'
        ].join('\n');

        appendLine(sudoText);
        input.value = '';
        resizeInput();
        return;
    }
    appendLine(`> ${command}`);
    input.value = '';
    resizeInput();
});

function openTerminalAfterZoom(event) {
    if (event.target !== macintoshArt || event.propertyName !== 'transform') {
        return;
    }

    macintoshArt.removeEventListener('transitionend', openTerminalAfterZoom);
    openTerminal();
}

function zoomIntoTerminal() {
    if (stage.classList.contains('exploded')) {
        return;
    }

    stage.classList.add('exploded');
    stage.setAttribute('aria-pressed', 'true');
    macintoshArt.addEventListener('transitionend', openTerminalAfterZoom);
}

function openTerminal() {
    macintoshArt.removeEventListener('transitionend', openTerminalAfterZoom);
    stage.classList.add('terminal-open');
    terminalView.classList.add('open');
    terminalView.setAttribute('aria-hidden', 'false');
    window.setTimeout(() => input.focus(), 430);
}

function closeTerminal() {
    terminalView.classList.remove('open');
    terminalView.setAttribute('aria-hidden', 'true');
    stage.classList.remove('terminal-open');
    stage.classList.remove('exploded');
    stage.setAttribute('aria-pressed', 'false');
    macintoshScreen.focus();
}

stage.addEventListener('click', (event) => {
    if (event.target !== macintoshScreen) {
        zoomIntoTerminal();
    }
});

stage.addEventListener('keydown', (event) => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target === stage) {
        event.preventDefault();
        zoomIntoTerminal();
    }
});

macintoshScreen.addEventListener('click', (event) => {
    event.stopPropagation();
    openTerminal();
});

macintoshScreen.setAttribute('tabindex', '0');
macintoshScreen.setAttribute('role', 'button');
macintoshScreen.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        event.stopPropagation();
        openTerminal();
    }
});

terminalClose.addEventListener('click', closeTerminal);
screen.addEventListener('click', () => input.focus());

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && terminalView.classList.contains('open')) {
        closeTerminal();
    }
});
