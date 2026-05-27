import {test, expect } from "@jest/globals";
import { getLevel } from "../app.js";
import fetchData from "../http.js"

jest.mock('../http.js');

beforeEach(()=> {jest.resetAllMocks();});

test("Accept", ()=>{
	fetchData.mockReturnValue({
		status: "ok",
		level: "2"
	});
	const result = getLevel(1);
	expect(result).toBe(`Ваш текущий уровень: 2`);
});

test("Refuse", ()=>{
	fetchData.mockReturnValue({
		status: "error"
	});
	const result = getLevel(1);
	expect(result).toBe(`Информация об уровне временно недоступна`);
});




