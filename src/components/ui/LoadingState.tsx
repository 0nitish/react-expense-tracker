export const LoadingState = ({ message }: { message?: string }) => {

    return (
        <>
            <p>Loading...</p>
            <span>{message}</span>
        </>
    )
}