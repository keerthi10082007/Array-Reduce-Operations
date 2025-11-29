const numbers = [45, 67, 89, 12, 56, 90, 33, 48];

function loadData() {
    arrayElements.innerHTML = ``;

    // Display array elements
    numbers.map((ele) => {
        arrayElements.innerHTML += `${ele}, `;
    });
}

function calculate() {
    // SUM
    let sum = numbers.reduce((sum, ele) => sum + ele, 0);

    // MAXIMUM ELEMENT
    let max = numbers.reduce((max, ele) => (max < ele ? ele : max));

    // MINIMUM ELEMENT
    let min = numbers.reduce((min, ele) => (min > ele ? ele : min));

    // AVERAGE
    let avg = (sum / numbers.length).toFixed(2);

    // COUNT
    let count = numbers.length;

    let result = [
        { op: "Sum", res: sum },
        { op: "Maximum", res: max },
        { op: "Minimum", res: min },
        { op: "Average", res: avg },
        { op: "Count", res: count }
    ];

    tableRows.innerHTML = ``;

    result.map((row) => {
        tableRows.innerHTML += `
            <tr>
                <td>${row.op}</td>
                <td>${row.res}</td>
            </tr>`;
    });
}
