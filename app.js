async function analyze() {
    const country = document.getElementById('country').value.trim();
    const city = document.getElementById('city').value.trim();

    if (!country || !city) return alert("Remplissez les deux champs.");

    // Reset interface
    document.getElementById('result').classList.remove('visible');
    document.getElementById('error').classList.remove('visible');
    document.getElementById('loader').classList.add('visible');
    document.getElementById('btn').disabled = true;

    try {
        // On interroge le serveur Python
        const response = await fetch(`/api/check?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}`);
        const data = await response.json();

        if (data.found) {
            document.getElementById('res-city').textContent = data.ville;
            document.getElementById('res-country').textContent = data.pays;
            
            const badge = document.getElementById('res-score');
            badge.textContent = data.score + "/100";
            badge.className = 'score-badge ' + (data.score >= 70 ? 'safe' : data.score >= 45 ? 'moderate' : 'danger');

            document.getElementById('v1').textContent = data.sg + "%";
            document.getElementById('v2').textContent = data.cr + "%";
            document.getElementById('v3').textContent = data.sn + "%";
            document.getElementById('res-tip').innerHTML = `<strong>Conseil :</strong> ${data.conseil}`;
            
            document.getElementById('result').classList.add('visible');
        } else {
            throw new Error("Ville non trouvée dans la base de données.");
        }
    } catch (e) {
        const errEl = document.getElementById('error');
        errEl.textContent = "⚠️ " + e.message;
        errEl.classList.add('visible');
    } finally {
        document.getElementById('loader').classList.remove('visible');
        document.getElementById('btn').disabled = false;
    }
}