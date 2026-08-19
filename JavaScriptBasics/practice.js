function func1() {
    const x = 10;

    function func2() {
     
        function func3(){
           console.log(`${x}`);
        }

        func3();

    }

    func2();
}

func1();