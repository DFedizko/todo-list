export const ProgressBar = ({ progress }: { progress: number | string }) => {
	return (
		<div className="bg-gray-100 h-2 w-full rounded-md">
			<div 
				className={`h-full bg-primary transition-all ease-in-out 
					duration-300 rounded-md`}
				style={{ width: `${progress}%` }}
				></div>
		</div>
	);
}
