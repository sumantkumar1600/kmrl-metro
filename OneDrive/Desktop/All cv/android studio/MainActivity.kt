package com.example.ca3

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            TechDashboard()
        }
    }
}

@Composable
fun TechDashboard() {
    val allTech = listOf("Java", "Android", "AI", "Kotlin", "Cybersecurity")
    var selectedFilter by remember { mutableStateOf("All") }

    val filteredList = if (selectedFilter == "All") allTech
    else allTech.filter { it == selectedFilter }

    Column(modifier = Modifier.padding(16.dp)) {

        var expanded by remember { mutableStateOf(false) }

        Box {
            Button(onClick = { expanded = true }) {
                Text("Filter: $selectedFilter")
            }

            DropdownMenu(
                expanded = expanded,
                onDismissRequest = { expanded = false }
            ) {
                DropdownMenuItem(
                    text = { Text("All") },
                    onClick = {
                        selectedFilter = "All"
                        expanded = false
                    }
                )
                allTech.forEach { tech ->
                    DropdownMenuItem(
                        text = { Text(tech) },
                        onClick = {
                            selectedFilter = tech
                            expanded = false
                        }
                    )
                }
            }
        }

        Spacer(modifier = Modifier.height(16.dp))

        LazyVerticalGrid(columns = GridCells.Fixed(2)) {
            items(filteredList) { tech ->
                TechItem(tech)
            }
        }
    }
}

@Composable
fun TechItem(name: String) {
    var rating by remember { mutableStateOf(0) }

    Card(
        modifier = Modifier
            .padding(8.dp)
            .fillMaxWidth()
    ) {
        Column(
            horizontalAlignment = Alignment.CenterHorizontally,
            modifier = Modifier.padding(12.dp)
        ) {
            Text(text = name, fontSize = 16.sp)

            Spacer(modifier = Modifier.height(8.dp))

            Row(horizontalArrangement = Arrangement.Center) {
                for (i in 1..5) {
                    TextButton(
                        onClick = { rating = i },
                        modifier = Modifier.size(36.dp),
                        contentPadding = PaddingValues(0.dp)
                    ) {
                        Text(
                            text = "★",
                            fontSize = 20.sp,
                            color = if (i <= rating) Color(0xFFFFD700) else Color.LightGray
                        )
                    }
                }
            }

            Spacer(modifier = Modifier.height(4.dp))

            Text(
                text = if (rating == 0) "Tap to rate" else "Rating: $rating / 5",
                fontSize = 13.sp,
                color = if (rating == 0) Color.Gray else Color.Black
            )
        }
    }
}