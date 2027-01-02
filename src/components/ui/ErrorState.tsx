import Button from "../Button";

export function ErrorState({ error, retryCallBack }: { error: string, retryCallBack: () => void }) {
    return (
        <div className="flex flex-col items-center" >
            <p className='text-red-500'>Error: {error}</p>
            <Button label='Retry' variant="danger" onClick={retryCallBack} />
        </div>
    )
}