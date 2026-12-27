function joinWaitlist(list, email) {
    const result = [...list];
    const normalized = email.trim().toLowerCase();

    const at = normalized.indexOf('@');

    if (at === -1 || !normalized.includes('.', at + 1)) {
        return result;
    }

    if (!result.includes(normalized)) {
        result.push(normalized);
    }

    return result;
}

module.exports = { joinWaitlist };