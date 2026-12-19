const getCurrentLocalDate = (): string => {
    const now = new Date();
    const tzOffsetMs = now.getTimezoneOffset() * 60 * 1000;
    return new Date(now.getTime() - tzOffsetMs).toISOString().slice(0, 10);

};
export default getCurrentLocalDate;