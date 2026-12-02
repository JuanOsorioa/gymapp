export getMembers() {
    return fetch(`${API_URL}/members`)
        .then(response => response.json());
}