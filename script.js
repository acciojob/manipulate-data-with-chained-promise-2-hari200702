function manipulation() {
	return new Promise((resolve)=>{
		setTimeout(()=>{
			resolve([1,2,3,4])
		},3000)
	})
}

manipulation().
	then((arr)=>{
		return new Promise((resolve)=>{
			setTimeout(()=>{
				let evenNumbers=arr.filter(num=>num%2===0)
				document.getElementById("output").innerText=evenNumbers;
				resolve(evenNumbers)
			},1000)
		})
	})
.then((arr)=>{
	return new Promise((resolve)=>{
		setTimeout(()=>{
			let multiplied = arr.map(num => num * 2);
			document.getElementById("output").innerText=multiplied;
			resolve(multiplied);
		},2000)
	})
})